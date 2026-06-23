# -*- coding: utf-8 -*-
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor

pdfmetrics.registerFont(TTFont('SimSun', 'C:/Windows/Fonts/simsun.ttc'))
pdfmetrics.registerFont(TTFont('SimHei', 'C:/Windows/Fonts/simhei.ttf'))

W, H = A4
LEFT = 20 * mm
RIGHT = W - 20 * mm
TOP = H - 14 * mm
BOTTOM = 14 * mm
BODY_W = RIGHT - LEFT

PRIMARY = HexColor('#1a1a2e')
ACCENT = HexColor('#1b5e20')
DARK = HexColor('#222222')
GRAY = HexColor('#555555')
LIGHT_GRAY = HexColor('#888888')

c = canvas.Canvas(r'd:\TraeTeam\test0420\伍莹_Resume_2027秋招.pdf', pagesize=A4)
y = TOP


def draw_section_title(title):
    global y
    y -= 7 * mm
    c.setFont('SimHei', 12)
    c.setFillColor(ACCENT)
    c.drawString(LEFT, y, title)
    y -= 1.8 * mm
    c.setStrokeColor(ACCENT)
    c.setLineWidth(1.2)
    c.line(LEFT, y, LEFT + BODY_W, y)
    y -= 4.5 * mm


def draw_bullet(text, indent=4*mm):
    global y
    c.setFont('SimSun', 9.5)
    c.setFillColor(DARK)
    x = LEFT + indent
    c.drawString(x, y, '\u2022')
    c.setFont('SimSun', 9.5)
    c.setFillColor(DARK)
    c.drawString(x + 3.5*mm, y, text)
    y -= 4.8 * mm


def draw_bullet_multi(lines, indent=4*mm):
    for line in lines:
        draw_bullet(line, indent)


def draw_company_header(company, role, period):
    global y
    c.setFont('SimHei', 11)
    c.setFillColor(DARK)
    c.drawString(LEFT, y, company)
    role_w = c.stringWidth(role, 'SimSun', 10)
    c.setFont('SimSun', 10)
    c.setFillColor(GRAY)
    c.drawString(RIGHT - role_w, y, role)
    c.setFont('SimSun', 9)
    c.setFillColor(LIGHT_GRAY)
    period_w = c.stringWidth(period, 'SimSun', 9)
    c.drawString(RIGHT - role_w - period_w - 6*mm, y, period)
    y -= 5.5 * mm


def draw_sub_project(name):
    global y
    y -= 1.5 * mm
    c.setFont('SimHei', 10)
    c.setFillColor(PRIMARY)
    c.drawString(LEFT + 4*mm, y, name)
    y -= 1 * mm
    c.setStrokeColor(HexColor('#dddddd'))
    c.setLineWidth(0.5)
    c.line(LEFT + 4*mm, y, LEFT + 4*mm + c.stringWidth(name, 'SimHei', 10), y)
    y -= 2 * mm


# ==================== HEADER ====================
c.setFont('SimHei', 26)
c.setFillColor(PRIMARY)
c.drawString(LEFT, y, '伍  莹')
y -= 9 * mm

c.setFont('SimSun', 10)
c.setFillColor(DARK)
c.drawString(LEFT, y, '15013581101  |  wwuyingg1999@163.com')
y -= 4 * mm

c.setFont('SimSun', 9.5)
c.setFillColor(GRAY)
c.drawString(LEFT, y, '求职意向：产品经理 / 技术产品经理 / 算法工程师  |  2027届应届生  |  NTU硕士在读')
y -= 7 * mm

# ==================== 教育背景 ====================
draw_section_title('教育背景')

c.setFont('SimHei', 10.5)
c.setFillColor(DARK)
c.drawString(LEFT, y, '新加坡南洋理工大学（NTU）')
c.setFont('SimSun', 10)
c.setFillColor(GRAY)
c.drawString(LEFT + 58*mm, y, '机器人与智能系统（RIS）硕士')
c.setFont('SimSun', 9)
c.setFillColor(LIGHT_GRAY)
pw = c.stringWidth('2026.08 - 2027.07（预计）', 'SimSun', 9)
c.drawString(RIGHT - pw, y, '2026.08 - 2027.07（预计）')
y -= 5 * mm

c.setFont('SimHei', 10.5)
c.setFillColor(DARK)
c.drawString(LEFT, y, '中国传媒大学')
c.setFont('SimSun', 10)
c.setFillColor(GRAY)
c.drawString(LEFT + 50*mm, y, '计算机科学与技术 工学学士  |  新闻学 文学学士（双学位）')
c.setFont('SimSun', 9)
c.setFillColor(LIGHT_GRAY)
pw = c.stringWidth('2017.09 - 2021.06', 'SimSun', 9)
c.drawString(RIGHT - pw, y, '2017.09 - 2021.06')
y -= 5 * mm

c.setFont('SimSun', 9.5)
c.setFillColor(LIGHT_GRAY)
c.drawString(LEFT + 50*mm, y, 'GPA: 83/100（计算机）| 82/100（新闻学）')
y -= 6 * mm

# ==================== 工作经历 ====================
draw_section_title('工作经历')

draw_company_header('优艾智合机器人（YOUIBOT ROBOTICS）', '产品经理', '2025.03 - 至今')

draw_sub_project('核心项目一：调度系统升级 — 运单管理与调度融合 & 订单引擎设计')
draw_bullet_multi([
    '主导将原有独立的运单管理系统与多机器人协同调度系统进行架构合并，消除数据孤岛，实现订单全生命周期闭环管理',
    '设计并落地「订单引擎」概念：统一接入上游MES/WMS/ERP等多源业务指令，通过策略层实现订单解析、优先级编排、拆分合并、异常重试等核心逻辑',
    '重构任务分发链路，引入基于D* Lite的动态路径规划算法，支持区域优先/效率优先/强制优先等多维度调度策略',
    '升级后系统日均处理运单量提升40%+，订单端到端平均响应时间缩短30%，支持客户现场50+台AGV并发调度',
])

draw_sub_project('核心项目二：厂内物流数据大屏搭建')
draw_bullet_multi([
    '从零规划并落地面向管理层与现场运营的数据可视化大屏体系，覆盖设备状态、任务执行效率、告警统计、产能分析等核心指标域',
    '设计数据采集管道：对接Fleet调度系统、Base车载系统、Pilot中控系统等多源实时数据流，统一时序数据存储与聚合计算方案',
    '使用Echarts / DataV构建多层可视化看板，支持全局概览、单机详情、历史趋势、异常溯源等交互场景，满足不同角色决策需求',
    '大屏上线后成为客户现场日常运营核心工具，助力现场问题定位效率提升60%+',
])

draw_sub_project('核心项目三：ATS6整机迭代 — Base-Pilot-Fleet 全链路打通')
draw_bullet_multi([
    '作为产品负责人统筹ATS6新机型从需求定义到交付落地的全流程，打通Base（车载底层）、Pilot（中控上位机）、Fleet（集群调度）三层软件架构',
    '定义E84半导体标准接口全流程节点规范（含机器人分配、路径移动、E84握手通信、储位门控/锁控、光栅安全、机械臂协作等15+标准动作节点）',
    '协调嵌入式、算法、软件工程、测试等多部门团队，拉齐硬件接口变更、协议适配、联调测试等跨职能依赖，保障按期交付',
    'ATS6已成功在多个半导体及3C电子客户现场部署运行，验证了全链路架构的可扩展性与稳定性',
])
y -= 2 * mm

draw_company_header('真对工业人工智能（ZDIAI）', '产品经理', '2022.09 - 2025.02')
draw_bullet_multi([
    '主导船舶能效管理与航速优化系统：整合航行与气象数据构建ML模型预测LNG蒸发率，使用Ridge Regression优化航速推荐，单航段燃油节省约5%（约$30,000/航段）',
    '搭建计算机视觉船员行为识别平台：采用YOLOv5+BiFormer架构提升小目标识别能力，识别准确率提升20%，新增5个场景，算法交付成本降低30%',
    '主导碳排放船舶信息集成平台开发，支持船端数据自动上传、断点续传与多维报表生成；合著论文发表于《珠江水运》期刊',
])
y -= 2 * mm

draw_company_header('腾讯（Tencent）', 'PCG平台与内容事业群 实习生', '2021.04 - 2021.07')
draw_bullet_multi([
    '负责腾讯新闻UGC话题圈运营，平均CTR 4.0%+，峰值互动量70,000+投票',
    '使用Axure RP完成原型设计，运用Hive SQL与Python进行数据分析，参与新闻推荐系统迭代并提出优化建议',
])
y -= 5 * mm

# ==================== 专业技能 ====================
draw_section_title('专业技能')

skills_data = [
    ('编程语言', 'Python, Java, C/C++, JavaScript, SQL, R, MATLAB'),
    ('AI / 算法', 'YOLOv5, BiFormer, D* Lite, Ridge Regression, TF-IDF, LDA, DBSCAN, SnowNLP'),
    ('框架工具', 'Flask, Android Studio, Axure RP, Echarts/DataV, Tableau, SPSS, Stata'),
    ('数据库', 'MySQL, MongoDB, PostgreSQL, Oracle, Redis, 时序数据库'),
    ('工业协议', 'HTTP, Modbus TCP, TCP/IP, SEMI E84/GEM, 多协议适配网关'),
    ('语言能力', '英语 IELTS 6.0（可阅读英文技术文献与撰写文档）'),
    ('证书', '全国计算机等级考试（NCRE）三级'),
]
for label, content in skills_data:
    c.setFont('SimHei', 9.5)
    c.setFillColor(DARK)
    c.drawString(LEFT + 4*mm, y, label + '：')
    lw = c.stringWidth(label + '\uff1a', 'SimHei', 9.5)
    c.setFont('SimSun', 9.5)
    c.setFillColor(GRAY)
    c.drawString(LEFT + 4*mm + lw, y, content)
    y -= 4.8 * mm

c.save()
print('DONE: 伍莹_Resume_2027秋招.pdf created successfully!')
