(() => {
  const lessons = [
    {
      id: 'home', title: '基准键位', subtitle: 'A S D F · J K L ;',
      text: 'asdf jkl; asdf jkl; sad dad; all fall; ask a lass; flask; glad lads; asdf jkl;'
    },
    {
      id: 'upper', title: '上排键位', subtitle: 'Q W E R T · Y U I O P',
      text: 'we read a draft. we ask for ideas. we write a short reply. our tutor reads the first draft.'
    },
    {
      id: 'lower', title: '下排键位', subtitle: 'Z X C V · B N M',
      text: 'my new plan can move beyond class. i can find a calm place to practice every day.'
    },
    {
      id: 'words', title: '常见英文词', subtitle: '单词与空格',
      text: 'study plan campus course adviser research essay deadline interview scholarship application'
    },
    {
      id: 'sentences', title: '完整句子', subtitle: '标点与连续输入',
      text: 'i will compare programs by curriculum, cost, and support. a clear plan starts with questions that matter to me.'
    },
    {
      id: 'academic', title: '学术表达', subtitle: '短段落练习',
      text: 'my research interests connect classroom learning with real problems. i will revise my draft, check each source, and explain my goals clearly.'
    }
  ];
  const testText = Array(5).fill([
    'a good study plan begins with curiosity and careful questions.',
    'i compare each program by its courses, support, location, and cost.',
    'clear writing helps me explain what i have learned and what i hope to do next.',
    'before i submit a draft, i check the facts and read every sentence again.'
  ].join(' ')).join(' ');
  const storageKey = 'ydedu.typing.v1';
  const $ = (id) => document.getElementById(id);
  const elements = {
    lessons: $('typing-lessons'), completed: $('typing-completed'), best: $('typing-best'),
    modeLesson: $('typing-mode-lesson'), modeTest: $('typing-mode-test'),
    duration: $('typing-duration'), category: $('typing-category'),
    title: $('typing-title'), subtitle: $('typing-subtitle'), nextKey: $('typing-next-key'),
    wpm: $('typing-wpm'), accuracy: $('typing-accuracy'), clockLabel: $('typing-clock-label'),
    clock: $('typing-clock'), progressValue: $('typing-progress-value'),
    progress: $('typing-progress'), target: $('typing-target'),
    targetPlain: $('typing-target-plain'), input: $('typing-input'),
    feedback: $('typing-feedback'), reset: $('typing-reset'), next: $('typing-next'),
    showKeyboard: $('typing-show-keyboard'), keyboard: $('typing-keyboard')
  };
  if (!elements.input) return;

  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved && typeof saved === 'object' && saved.lessons && typeof saved.lessons === 'object') {
        return saved;
      }
    } catch (_) {
      // Private browsing can block storage; practice still works without it.
    }
    return { lessons: {}, bestTestWpm: 0 };
  }

  const saved = readProgress();
  const state = {
    mode: 'lesson', lessonIndex: 0, seconds: 60, prompt: '', input: '',
    totalTyped: 0, errors: 0, startedAt: null, finishedAt: null,
    finished: false, timer: null, characters: []
  };

  function persistProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch (_) {
      // A full or unavailable local store must not interrupt the exercise.
    }
  }

  function formatTime(milliseconds) {
    const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
    return String(Math.floor(totalSeconds / 60)).padStart(2, '0') + ':' +
      String(totalSeconds % 60).padStart(2, '0');
  }

  function elapsedMilliseconds() {
    if (state.startedAt === null) return 0;
    return (state.finishedAt === null ? performance.now() : state.finishedAt) - state.startedAt;
  }

  function score() {
    const elapsed = elapsedMilliseconds();
    let correct = 0;
    for (let index = 0; index < state.input.length; index += 1) {
      if (state.input[index] === state.prompt[index]) correct += 1;
    }
    return {
      elapsed,
      wpm: state.startedAt === null ? 0 : Math.round(correct * 12 * 1000 / Math.max(elapsed, 1000)),
      accuracy: state.totalTyped ? Math.round((state.totalTyped - state.errors) * 100 / state.totalTyped) : 100
    };
  }

  function renderOverview() {
    const records = Object.values(saved.lessons);
    const completed = records.filter((record) => record && record.completed).length;
    const best = Math.max(Number(saved.bestTestWpm) || 0,
      ...records.map((record) => Number(record && record.bestWpm) || 0));
    elements.completed.textContent = completed + ' / ' + lessons.length;
    elements.best.textContent = best ? best + ' WPM' : '--';
  }

  function renderLessons() {
    elements.lessons.replaceChildren();
    lessons.forEach((lesson, index) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = state.mode === 'lesson' && state.lessonIndex === index ? 'is-current' : '';
      button.setAttribute('aria-current', button.className ? 'step' : 'false');
      const number = document.createElement('span');
      number.className = 'typing-lesson-number';
      number.textContent = String(index + 1).padStart(2, '0');
      const name = document.createElement('span');
      name.className = 'typing-lesson-name';
      name.textContent = lesson.title;
      button.append(number, name);
      if (saved.lessons[lesson.id] && saved.lessons[lesson.id].completed) {
        const done = document.createElement('span');
        done.className = 'typing-lesson-done';
        done.textContent = '已完成';
        button.append(done);
      }
      button.addEventListener('click', () => {
        state.mode = 'lesson';
        state.lessonIndex = index;
        resetSession(true);
      });
      item.append(button);
      elements.lessons.append(item);
    });
  }

  function renderKeyboard() {
    const rows = [
      'qwertyuiop'.split(''),
      "asdfghjkl;'".split(''),
      ['Shift', ...'zxcvbnm,./'.split(''), 'Shift'],
      [' ']
    ];
    rows.forEach((keys) => {
      const row = document.createElement('div');
      row.className = 'typing-key-row';
      keys.forEach((key) => {
        const cap = document.createElement('span');
        cap.className = 'typing-key';
        if (key === 'Shift') cap.classList.add('is-shift');
        if (key === ' ') cap.classList.add('is-space');
        cap.dataset.key = key;
        cap.textContent = key === 'Shift' ? '⇧' : key === ' ' ? 'Space' : key.toUpperCase();
        row.append(cap);
      });
      elements.keyboard.append(row);
    });
  }

  function renderNextKey() {
    const next = state.prompt[state.input.length];
    elements.nextKey.textContent = next === undefined ? '本段完成' :
      '下一个：' + (next === ' ' ? '空格' : next.toUpperCase());
    elements.keyboard.querySelectorAll('.typing-key.is-next').forEach((key) => key.classList.remove('is-next'));
    if (next === undefined) return;
    const wanted = next.toLowerCase();
    elements.keyboard.querySelectorAll('.typing-key').forEach((key) => {
      if (key.dataset.key === wanted || (next !== wanted && key.dataset.key === 'Shift')) {
        key.classList.add('is-next');
      }
    });
  }

  function renderTypedText() {
    state.characters.forEach((character, index) => {
      character.className = index < state.input.length
        ? (state.input[index] === state.prompt[index] ? 'is-correct' : 'is-wrong')
        : (index === state.input.length ? 'is-current' : '');
    });
    renderNextKey();
  }

  function renderMetrics() {
    const result = score();
    const progress = state.mode === 'test'
      ? Math.min(100, Math.round(result.elapsed * 100 / (state.seconds * 1000)))
      : Math.round(state.input.length * 100 / state.prompt.length);
    elements.wpm.textContent = String(result.wpm);
    elements.accuracy.textContent = String(result.accuracy);
    elements.clock.textContent = state.mode === 'test'
      ? formatTime(state.seconds * 1000 - result.elapsed)
      : formatTime(result.elapsed);
    elements.progressValue.textContent = String(progress);
    elements.progress.value = progress;
  }

  function stopTimer() {
    if (state.timer !== null) clearInterval(state.timer);
    state.timer = null;
  }

  function finishSession() {
    if (state.finished) return;
    state.finishedAt = performance.now();
    state.finished = true;
    stopTimer();
    elements.input.disabled = true;
    const result = score();
    if (state.mode === 'lesson') {
      const lesson = lessons[state.lessonIndex];
      const previous = saved.lessons[lesson.id] || {};
      saved.lessons[lesson.id] = {
        completed: true,
        bestWpm: Math.max(Number(previous.bestWpm) || 0, result.wpm),
        bestAccuracy: Math.max(Number(previous.bestAccuracy) || 0, result.accuracy)
      };
      elements.feedback.textContent = '本课完成 · ' + result.wpm + ' WPM · 正确率 ' + result.accuracy + '%';
      elements.next.hidden = state.lessonIndex === lessons.length - 1;
    } else {
      saved.bestTestWpm = Math.max(Number(saved.bestTestWpm) || 0, result.wpm);
      elements.feedback.textContent = '测速完成 · ' + result.wpm + ' WPM · 正确率 ' + result.accuracy + '%';
    }
    elements.feedback.hidden = false;
    persistProgress();
    renderLessons();
    renderOverview();
    renderMetrics();
    renderNextKey();
  }

  function resetSession(focusInput = false) {
    stopTimer();
    state.prompt = state.mode === 'lesson' ? lessons[state.lessonIndex].text : testText;
    state.input = '';
    state.totalTyped = 0;
    state.errors = 0;
    state.startedAt = null;
    state.finishedAt = null;
    state.finished = false;
    elements.input.value = '';
    elements.input.disabled = false;
    elements.feedback.hidden = true;
    elements.next.hidden = true;
    elements.modeLesson.classList.toggle('is-active', state.mode === 'lesson');
    elements.modeTest.classList.toggle('is-active', state.mode === 'test');
    elements.modeLesson.setAttribute('aria-pressed', String(state.mode === 'lesson'));
    elements.modeTest.setAttribute('aria-pressed', String(state.mode === 'test'));
    elements.duration.hidden = state.mode !== 'test';
    elements.category.textContent = state.mode === 'lesson'
      ? '课程 ' + String(state.lessonIndex + 1).padStart(2, '0') + ' / ' + String(lessons.length).padStart(2, '0')
      : '限时测速';
    elements.title.textContent = state.mode === 'lesson' ? lessons[state.lessonIndex].title : '英文输入测速';
    elements.subtitle.textContent = state.mode === 'lesson'
      ? lessons[state.lessonIndex].subtitle : state.seconds + ' 秒';
    elements.clockLabel.textContent = state.mode === 'lesson' ? '用时' : '剩余';
    elements.reset.textContent = state.mode === 'lesson' ? '重新开始' : '重新测速';
    elements.target.replaceChildren();
    const fragment = document.createDocumentFragment();
    state.characters = Array.from(state.prompt, (letter) => {
      const span = document.createElement('span');
      span.textContent = letter;
      fragment.append(span);
      return span;
    });
    elements.target.append(fragment);
    elements.targetPlain.textContent = state.prompt;
    renderLessons();
    renderTypedText();
    renderMetrics();
    if (focusInput) elements.input.focus();
  }

  elements.input.addEventListener('beforeinput', (event) => {
    if (event.inputType === 'insertLineBreak' || event.inputType === 'insertParagraph' ||
        event.inputType === 'insertFromPaste' || event.inputType === 'insertFromDrop') {
      event.preventDefault();
      return;
    }
    const end = elements.input.value.length;
    if (elements.input.selectionStart !== end || elements.input.selectionEnd !== end) {
      elements.input.setSelectionRange(end, end);
    }
  });
  elements.input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') event.preventDefault();
  });
  elements.input.addEventListener('paste', (event) => event.preventDefault());
  elements.input.addEventListener('drop', (event) => event.preventDefault());
  elements.input.addEventListener('input', (event) => {
    if (state.finished || event.isComposing) return;
    elements.input.value = elements.input.value.replace(/[\r\n]/g, '').slice(0, state.prompt.length);
    const current = elements.input.value;
    if (current.length > state.input.length) {
      for (let index = state.input.length; index < current.length; index += 1) {
        state.totalTyped += 1;
        if (current[index] !== state.prompt[index]) state.errors += 1;
      }
    }
    state.input = current;
    if (state.startedAt === null && current.length) {
      state.startedAt = performance.now();
      state.timer = setInterval(() => {
        if (state.mode === 'test' && elapsedMilliseconds() >= state.seconds * 1000) {
          finishSession();
        } else {
          renderMetrics();
        }
      }, 200);
    }
    renderTypedText();
    renderMetrics();
    if (state.input.length === state.prompt.length) finishSession();
  });
  elements.input.addEventListener('compositionend', () => {
    elements.input.dispatchEvent(new Event('input'));
  });
  elements.modeLesson.addEventListener('click', () => { state.mode = 'lesson'; resetSession(true); });
  elements.modeTest.addEventListener('click', () => { state.mode = 'test'; resetSession(true); });
  elements.duration.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      state.seconds = Number(button.dataset.seconds);
      elements.duration.querySelectorAll('button').forEach((option) => {
        const active = option === button;
        option.classList.toggle('is-active', active);
        option.setAttribute('aria-pressed', String(active));
      });
      resetSession(true);
    });
  });
  elements.reset.addEventListener('click', () => resetSession(true));
  elements.next.addEventListener('click', () => {
    if (state.lessonIndex < lessons.length - 1) {
      state.lessonIndex += 1;
      resetSession(true);
    }
  });
  elements.showKeyboard.addEventListener('change', () => {
    elements.keyboard.hidden = !elements.showKeyboard.checked;
  });

  renderKeyboard();
  renderOverview();
  resetSession();
})();
