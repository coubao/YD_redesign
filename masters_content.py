"""Original master's application guides backed by university admissions pages.

Review date is an editorial snapshot, not a promise that deadlines stay fixed.
"""

MASTERS_REVIEWED_ON = '2026-12-28'

MASTERS_SUBJECTS = (
    {
        'slug': 'computer-science',
        'title': '计算机科学',
        'english': 'Computer Science',
        'summary': '先核对课程基础，再区分系统、算法、人工智能等方向与项目培养方式。',
        'preparation': (
            '整理微积分、编程、数据结构与计算机系统相关课程，逐项对照项目要求。',
            '用项目或研究经历说明自己解决过什么问题，而不只列工具名称。',
            '确认目标项目是否允许跨专业申请，以及是否需要先补桥梁课程。',
        ),
        'questions': (
            '目标方向偏研究、工程实践，还是希望保留探索空间？',
            '已修课程能否证明算法、编程和计算机基础？',
            '申请材料里最能体现技术深度的证据是什么？',
        ),
        'programs': (
            {
                'school': '纽约大学坦登工程学院',
                'name': 'Computer Science, MS',
                'deadline': '秋季入学：12 月 1 日优先、2 月 15 日常规；院校页面未标明年份，2027 批次请再次核对。',
                'background': '优先考虑计算机、数学、科学或工程本科学位；其他背景单独评估。另要求大学阶段科学课程、微积分、编程与数据结构等基础。',
                'tests': 'GRE 可选；需要英语成绩的申请者按工程学院要求提交。',
                'materials': '成绩单、简历、文书；推荐信对硕士申请者为可选。',
                'cost': '学费随入学学期和修读学分变化，以项目官方费用入口为准。',
                'sources': (
                    ('项目与费用', 'https://engineering.nyu.edu/academics/programs/computer-science-ms'),
                    ('申请要求', 'https://engineering.nyu.edu/admissions/graduate/admissions-requirements'),
                    ('截止日期', 'https://engineering.nyu.edu/admissions/graduate/apply/application-deadlines'),
                ),
            },
            {
                'school': '佐治亚理工学院',
                'name': 'MS in Computer Science（校内项目）',
                'deadline': '每年仅秋季入学；院校页面列示次年秋季的截止日为 2 月 1 日，2027 批次请再次核对。',
                'background': '强计算机本科基础（包括 C 语言）受到推荐；院校列示期望的最低 GPA 为 3.0/4.0。',
                'tests': '学院当前招生页称 GRE 非必需、提交后会纳入评估；英语要求见院校页面。不同官方材料曾出现不一致，申请前请向项目确认。',
                'materials': '在线申请、三封推荐信；个人陈述等要求以申请系统为准。',
                'cost': '学费和杂费按实际入学年度的院校账单核对。',
                'sources': (
                    ('学院招生要求', 'https://www.cc.gatech.edu/ms-computer-science-admission-requirements'),
                ),
            },
        ),
    },
    {
        'slug': 'data-science',
        'title': '数据科学',
        'english': 'Data Science',
        'summary': '跨专业机会较多，但数学、统计与编程基础仍要逐项证明。',
        'preparation': (
            '先核对微积分、线性代数、统计与编程先修课是否满足项目规定。',
            '挑选一个完整的数据项目，讲清问题、方法、验证与局限。',
            '比较研究型课程、行业实践和毕业项目的比重。',
        ),
        'questions': (
            '缺少的先修课程能否在入学前补齐？',
            '目标项目重统计推断、机器学习，还是应用场景？',
            '是否有能解释业务问题的数据分析作品？',
        ),
        'programs': (
            {
                'school': '纽约大学数据科学中心',
                'name': 'MS in Data Science',
                'deadline': '2027 秋季申请截至 2027 年 2 月 12 日。',
                'background': '要求微积分 I、线性代数、计算机科学入门，以及微积分 II、概率、统计或同等数学密集课程中的一项。',
                'tests': 'GRE 可选；如适用，提交英语能力考试成绩。',
                'materials': '成绩单、三封推荐信、学术目的陈述。',
                'cost': '学费与奖学金安排请从项目官方招生页面核对。',
                'sources': (
                    ('2027 招生要求', 'https://cds.nyu.edu/admissions/masters-in-data-science-admissions-req/admissions-requirements/'),
                    ('项目概览', 'https://cds.nyu.edu/admissions/'),
                ),
            },
            {
                'school': '弗吉尼亚大学数据科学学院',
                'name': 'Residential MS in Data Science',
                'deadline': '2027 秋季常规轮截至 2027 年 3 月 1 日；国际申请者宜在优先轮或常规轮申请。',
                'background': '不限本科专业，但入学前须完成微积分 II、线性代数、编程、统计四项先修要求。',
                'tests': 'GRE/GMAT 不纳入评估；非英语授课本科学位通常需要英语成绩。',
                'materials': '短答、音频回答、两封推荐信、简历和成绩单。',
                'cost': '2027–28 学年的学费尚待学校确定，请查看官方费用页。',
                'sources': (
                    ('2027 截止日期', 'https://datascience.virginia.edu/degrees/info/deadlines-and-events'),
                    ('招生要求', 'https://datascience.virginia.edu/msds/admissions'),
                    ('项目与费用', 'https://datascience.virginia.edu/degrees/msds-residential'),
                ),
            },
        ),
    },
    {
        'slug': 'finance',
        'title': '金融',
        'english': 'Finance',
        'summary': '项目对量化基础、职业动机和实习经历的侧重点不同，适合按职业目标选校。',
        'preparation': (
            '列出数学、统计、经济学、会计与编程课程，检查量化训练是否充分。',
            '把实习经历写成可验证的职责、分析过程与结果。',
            '比较项目的课程长度、实习支持、签证时间和整体预算。',
        ),
        'questions': (
            '毕业后希望从事投资、企业金融、金融科技还是其他方向？',
            '量化课程与实习材料能否支撑这一目标？',
            '申请轮次和国际申请截止日是否不同？',
        ),
        'programs': (
            {
                'school': '麻省理工学院斯隆管理学院',
                'name': 'Master of Finance',
                'deadline': '2027 入学申请截至 2027 年 1 月 5 日美东时间 15:00。',
                'background': '重视数学、统计、计算机与金融相关的学术或实践证据；不以单一本科专业为准。',
                'tests': 'GMAT/GRE 可选；学院不接受 TOEFL/IELTS，英语能力在面试中评估。',
                'materials': '成绩单、推荐材料、短答等，以 2027 申请清单为准。',
                'cost': '官方列示申请费 150 美元；学费与资助另查项目页面。',
                'sources': (
                    ('2027 申请清单', 'https://mitsloan.mit.edu/mfin/admissions/how-to-apply'),
                    ('考试与英语说明', 'https://mitsloan.mit.edu/mfin/admissions/common-questions'),
                ),
            },
            {
                'school': '范德堡大学欧文管理学院',
                'name': 'MS Finance',
                'deadline': '2027 秋季第四轮截至 2027 年 2 月 24 日；需签证的国际申请者最晚申请日为 4 月 5 日，提交轮次请向校方确认。',
                'background': '入学前须持有本科学位或同等学历；金融相关实习受到推荐，但不是必需。',
                'tests': 'GMAT/GRE 可选；国际申请者需提交英语成绩或取得豁免。',
                'materials': '成绩单、简历、文书、一封推荐信及视频回答。',
                'cost': '官方列示申请费 100 美元；学费以项目官方费用页为准。',
                'sources': (
                    ('2027 轮次与资格', 'https://business.vanderbilt.edu/masters-in-finance/admissions/'),
                    ('材料与申请费', 'https://business.vanderbilt.edu/masters-in-finance/admissions/application-instructions/'),
                    ('学费与资助', 'https://business.vanderbilt.edu/masters-in-finance/admissions/tuition-financial-aid/'),
                ),
            },
        ),
    },
)
