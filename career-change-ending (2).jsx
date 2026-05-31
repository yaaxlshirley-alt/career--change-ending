import { useState, useEffect, useMemo } from "react";

const gold="#C5A55A",goldDim="#8B7635",bg="#0C0C0E";

const IND=[
  {id:"internet",n:"互联网",icon:"\u27C1"},
  {id:"ai",n:"AI/科技",icon:"\u25EC"},
  {id:"finance",n:"金融",icon:"\u25C9"},
  {id:"film",n:"影视",icon:"\u263D"},
  {id:"game",n:"游戏",icon:"\u2B21"},
  {id:"education",n:"教育",icon:"\u25B3"},
  {id:"medical",n:"医疗",icon:"\u2726"},
  {id:"realestate",n:"房地产",icon:"\u25A2"},
  {id:"food",n:"餐饮",icon:"\u25CE"},
  {id:"media",n:"自媒体",icon:"\u2727"},
  {id:"gov",n:"体制内",icon:"\u22A1"},
  {id:"manufacture",n:"制造业",icon:"\u2699"},
  {id:"ecommerce",n:"电商",icon:"\u229B"},
  {id:"law",n:"法律",icon:"\u2696"},
  {id:"consulting",n:"咨询",icon:"\u25C8"},
  {id:"design",n:"设计",icon:"\u2736"},
];

// 50 questions, 4 options each
// h=硬实力 g=抗压 s=社交 m=财力 j=判断力
const Q=[
{q:"你接手了一个烂尾项目，deadline在下周。",t:"命运之轮",o:[
  {t:"通宵硬肝死也要交",s:{h:0,g:1,s:0,m:0,j:0}},{t:"砍掉80%需求只保核心功能",s:{h:0,g:0,s:0,m:0,j:2}},{t:"拉所有人开会重新谈排期",s:{h:0,g:0,s:0,m:0,j:0}},{t:"跟领导坦白风险让他决定",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"上线前一天发现关键Bug，修复需要72小时。",t:"塔楼",o:[
  {t:"带着Bug上出事再说",s:{h:0,g:0,s:0,m:0,j:0}},{t:"申请延期写清楚风险评估",s:{h:0,g:0,s:0,m:0,j:1}},{t:"找人分头修压到24小时",s:{h:1,g:1,s:0,m:0,j:0}},{t:"先上降级方案再慢慢修",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你负责的项目数据造假被发现——不是你做的但你是负责人。",t:"审判",o:[
  {t:"主动跟领导坦白并查清楚",s:{h:0,g:0,s:0,m:0,j:0}},{t:"先把数据修正了再汇报",s:{h:1,g:0,s:0,m:0,j:0}},{t:"找到造假的人让他承担",s:{h:0,g:0,s:0,m:0,j:0}},{t:"写一份完整的复盘报告给全团队",s:{h:0,g:0,s:0,m:0,j:2}}]},
{q:"连续做了三个失败项目，领导找你谈话。",t:"命运之轮",o:[
  {t:"逐个复盘每个项目的具体原因",s:{h:0,g:0,s:0,m:0,j:1}},{t:"表态愿意继续扛用结果证明",s:{h:0,g:1,s:0,m:0,j:0}},{t:"问领导觉得问题出在哪里",s:{h:0,g:0,s:0,m:0,j:0}},{t:"主动申请调到更适合的方向",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你的方案被否了三次，每次理由都不同。",t:"倒吊人",o:[
  {t:"直接问决策者：你到底要什么",s:{h:0,g:0,s:0,m:0,j:0}},{t:"做五个版本让他选",s:{h:1,g:0,s:0,m:0,j:0}},{t:"找到真正决策者跳过中间人",s:{h:0,g:0,s:1,m:0,j:0}},{t:"分析三次否决的共同点找规律",s:{h:0,g:0,s:0,m:0,j:2}}]},
{q:"团队两个核心成员闹矛盾项目推不动。",t:"恋人",o:[
  {t:"分别聊清楚诉求再协调",s:{h:0,g:0,s:1,m:0,j:0}},{t:"拍桌子：不配合就换人",s:{h:0,g:0,s:0,m:0,j:0}},{t:"调整分工让两人不用直接协作",s:{h:0,g:0,s:0,m:0,j:1}},{t:"拉第三个人进来缓冲",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"一个重要合作伙伴突然毁约项目面临停滞。",t:"塔楼",o:[
  {t:"一天内找到替代方案",s:{h:0,g:1,s:0,m:0,j:0}},{t:"评估损失决定止损还是补上",s:{h:0,g:0,s:0,m:0,j:2}},{t:"找关系斡旋挽回合作",s:{h:0,g:0,s:1,m:0,j:0}},{t:"拆解需求看能不能内部消化",s:{h:1,g:0,s:0,m:0,j:0}}]},
{q:"你做了详细调研报告老板看都没看就否了。",t:"倒吊人",o:[
  {t:"问清楚他的判断依据",s:{h:0,g:0,s:0,m:0,j:0}},{t:"算了执行他的方案",s:{h:0,g:1,s:0,m:0,j:0}},{t:"拿数据跟他正面硬刚",s:{h:0,g:0,s:0,m:0,j:0}},{t:"用三句话提炼核心结论重新汇报",s:{h:0,g:0,s:0,m:0,j:1}}]},
{q:"甲方推翻了上周确认的全部方案要求重做。",t:"恶魔",o:[
  {t:"拿出确认邮件要求追加预算",s:{h:0,g:0,s:0,m:0,j:2}},{t:"在旧方案上改30%说是新方案",s:{h:0,g:0,s:0,m:0,j:0}},{t:"微笑说好然后通宵加班",s:{h:0,g:1,s:0,m:0,j:0}},{t:"约甲方面谈搞清楚真实需求",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"客户提了个你知道不可能实现的需求。",t:"愚者",o:[
  {t:"分析不可能的原因给替代方案",s:{h:1,g:0,s:0,m:0,j:0}},{t:"先答应做到哪算哪",s:{h:0,g:0,s:0,m:0,j:0}},{t:"问他背后真正想解决什么问题",s:{h:0,g:0,s:0,m:0,j:1}},{t:"做个demo证明为什么不可行",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"商务谈判对方要求再降价15%否则不签。",t:"力量",o:[
  {t:"打包附加服务维持价格",s:{h:0,g:0,s:0,m:1,j:0}},{t:"降价但缩减交付范围",s:{h:0,g:0,s:0,m:0,j:2}},{t:"让步先签下来再说",s:{h:0,g:0,s:0,m:0,j:0}},{t:"拿出竞品对比证明你的溢价合理",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"大客户对竞争对手表示了兴趣。",t:"战车",o:[
  {t:"主动约见面了解不满意什么",s:{h:0,g:0,s:1,m:0,j:0}},{t:"给一个对手给不了的独家方案",s:{h:1,g:0,s:0,m:0,j:0}},{t:"降价留客",s:{h:0,g:0,s:0,m:0,j:0}},{t:"让他走但保持关系等他回来",s:{h:0,g:0,s:0,m:0,j:1}}]},
{q:"你辛苦做的提案客户一周没回音。",t:"隐者",o:[
  {t:"发条微信跟进不卑不亢",s:{h:0,g:0,s:0,m:0,j:0}},{t:"准备Plan B不在一棵树上吊死",s:{h:0,g:0,s:0,m:0,j:1}},{t:"每天打电话催",s:{h:0,g:0,s:0,m:0,j:0}},{t:"找到他身边的人侧面了解情况",s:{h:0,g:0,s:1,m:0,j:0}}]},
{q:"同事的方案有致命漏洞但他是领导红人。",t:"正义",o:[
  {t:"私下跟他聊给面子",s:{h:0,g:0,s:1,m:0,j:0}},{t:"会上直接点出来",s:{h:0,g:0,s:0,m:0,j:0}},{t:"邮件抄送领导留痕",s:{h:0,g:0,s:0,m:0,j:0}},{t:"用自己的方案做对比让领导自己判断",s:{h:0,g:0,s:0,m:0,j:1}}]},
{q:"你带的人犯了大错导致客户投诉。",t:"审判",o:[
  {t:"自己扛下来内部再处理",s:{h:0,g:1,s:0,m:0,j:0}},{t:"一起去道歉各担各的责任",s:{h:0,g:0,s:0,m:0,j:0}},{t:"反思是不是流程没卡住",s:{h:0,g:0,s:0,m:0,j:2}},{t:"先安抚客户再追究内部",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"公司裁员名单里有你团队的人。",t:"死神",o:[
  {t:"帮他争取最好的赔偿方案",s:{h:0,g:0,s:1,m:0,j:0}},{t:"就事论事走流程",s:{h:0,g:0,s:0,m:0,j:0}},{t:"帮他介绍下家机会",s:{h:0,g:0,s:1,m:0,j:0}},{t:"跟HR谈能不能换个人或保住他",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"新来的空降领导改了你所有流程。",t:"塔楼",o:[
  {t:"先执行观察三个月再评价",s:{h:0,g:0,s:0,m:0,j:1}},{t:"直接表达不同意见",s:{h:0,g:0,s:0,m:0,j:0}},{t:"找盟友一起对抗",s:{h:0,g:0,s:0,m:0,j:0}},{t:"选几个小点试点对比新旧方案",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"跨部门协作对方总是拖你进度。",t:"战车",o:[
  {t:"升级给双方领导协调",s:{h:0,g:0,s:0,m:0,j:0}},{t:"自己把对方的活也干了",s:{h:1,g:0,s:0,m:0,j:0}},{t:"拿数据证明是对方延误的",s:{h:0,g:0,s:0,m:0,j:2}},{t:"跟对方负责人一对一沟通达成共识",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"一个你讨厌但能力很强的人想加入团队。",t:"恋人",o:[
  {t:"要他能力第一",s:{h:1,g:0,s:0,m:0,j:0}},{t:"不要团队氛围更重要",s:{h:0,g:0,s:0,m:0,j:0}},{t:"设试用期观察",s:{h:0,g:0,s:0,m:0,j:1}},{t:"让团队投票决定",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"两个offer：A加薪30%天花板明显，B平薪但赛道有想象空间。",t:"命运之轮",o:[
  {t:"选A先拿到钱",s:{h:0,g:0,s:0,m:1,j:0}},{t:"选B赌赛道红利",s:{h:0,g:0,s:0,m:0,j:0}},{t:"拿A的offer去跟B谈加薪",s:{h:0,g:0,s:0,m:0,j:0}},{t:"深入调研B的行业前景再决定",s:{h:0,g:0,s:0,m:0,j:2}}]},
{q:"猎头挖你去创业公司当合伙人没底薪只有期权。",t:"愚者",o:[
  {t:"深入调研团队和商业模式",s:{h:0,g:0,s:0,m:0,j:1}},{t:"算了我需要稳定收入",s:{h:0,g:0,s:0,m:0,j:0}},{t:"要求至少保底薪再谈",s:{h:0,g:0,s:0,m:0,j:0}},{t:"先兼职参与三个月再决定全职",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"现在的工作稳定但无聊你35岁了。",t:"隐者",o:[
  {t:"业余时间探索新方向",s:{h:0,g:0,s:0,m:0,j:2}},{t:"忍着稳定比什么都重要",s:{h:0,g:0,s:0,m:1,j:0}},{t:"裸辞逼自己一把",s:{h:0,g:0,s:0,m:0,j:0}},{t:"内部转岗试试不同业务线",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你发现自己所在行业正在衰退。",t:"死神",o:[
  {t:"立刻开始布局转型",s:{h:0,g:0,s:0,m:0,j:0}},{t:"等等看也许能再撑几年",s:{h:0,g:0,s:0,m:0,j:0}},{t:"找行业里还在增长的细分方向",s:{h:0,g:0,s:0,m:0,j:1}},{t:"先存钱给自己留退路",s:{h:0,g:0,s:0,m:1,j:0}}]},
{q:"前同事拉你创业你俩关系好但他能力一般。",t:"恋人",o:[
  {t:"拒绝关系好不代表能合作",s:{h:0,g:0,s:0,m:0,j:2}},{t:"加入有信任基础更重要",s:{h:0,g:0,s:0,m:0,j:0}},{t:"可以但明确分工和退出机制",s:{h:0,g:0,s:0,m:0,j:0}},{t:"帮他出主意但自己不入伙",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"有机会去海外工作一年但回来位置可能没了。",t:"愚者",o:[
  {t:"去眼界比位置重要",s:{h:0,g:1,s:0,m:0,j:0}},{t:"不去风险太大",s:{h:0,g:0,s:0,m:0,j:0}},{t:"谈好回来的安排再去",s:{h:0,g:0,s:0,m:0,j:1}},{t:"去但保持跟公司核心人的联系",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"老板让你负责一个你完全不懂的方向。",t:"魔术师",o:[
  {t:"花一周调研再动手",s:{h:1,g:0,s:0,m:0,j:0}},{t:"边做边学缺啥补啥",s:{h:0,g:1,s:0,m:0,j:0}},{t:"拉一个懂的人搭档",s:{h:0,g:0,s:0,m:0,j:0}},{t:"跟老板确认预期和资源再接",s:{h:0,g:0,s:0,m:0,j:1}}]},
{q:"你需要两周内学会一个全新工具完成项目。",t:"魔术师",o:[
  {t:"找最好的教程系统学",s:{h:1,g:0,s:0,m:0,j:2}},{t:"直接上手做遇到问题再查",s:{h:0,g:0,s:0,m:0,j:0}},{t:"找会的人pair work",s:{h:0,g:0,s:0,m:0,j:0}},{t:"拆解需求看哪些功能必须学哪些可以绕过",s:{h:0,g:0,s:0,m:0,j:1}}]},
{q:"面试被问到完全不懂的专业问题。",t:"星星",o:[
  {t:"坦白说不懂说清怎么学",s:{h:0,g:0,s:0,m:0,j:0}},{t:"用相关知识绕着回答",s:{h:0,g:0,s:0,m:0,j:0}},{t:"反问这个在工作中怎么用",s:{h:0,g:0,s:0,m:0,j:0}},{t:"说不会但展示你快速学习的案例",s:{h:0,g:0,s:0,m:0,j:1}}]},
{q:"你最核心的技能正在被AI取代。",t:"死神",o:[
  {t:"学会用AI变成AI加你的技能",s:{h:0,g:0,s:0,m:0,j:1}},{t:"转向AI暂时做不了的事",s:{h:0,g:0,s:0,m:0,j:0}},{t:"焦虑但没有行动",s:{h:0,g:0,s:0,m:0,j:0}},{t:"研究AI在你领域的局限然后深耕",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"同行业人脉都在一个你没加入的圈子里。",t:"教皇",o:[
  {t:"找圈内人引荐",s:{h:0,g:0,s:1,m:0,j:2}},{t:"先做出成绩让他们来找你",s:{h:0,g:0,s:0,m:0,j:0}},{t:"线上输出内容吸引关注",s:{h:0,g:0,s:0,m:0,j:0}},{t:"参加行业活动主动建立连接",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你的存款够裸辞后撑多久？",t:"星星",o:[
  {t:"三个月以内",s:{h:0,g:0,s:0,m:0,j:0}},{t:"半年左右",s:{h:0,g:0,s:0,m:0,j:0}},{t:"一年",s:{h:0,g:0,s:0,m:1,j:0}},{t:"两年以上",s:{h:0,g:0,s:0,m:2,j:0}}]},
{q:"转行可能导致收入下降50%你能接受多久？",t:"力量",o:[
  {t:"最多三个月",s:{h:0,g:0,s:0,m:0,j:0}},{t:"半年",s:{h:0,g:0,s:0,m:0,j:0}},{t:"一年内能恢复就行",s:{h:0,g:0,s:0,m:0,j:0}},{t:"方向对两年都行",s:{h:0,g:1,s:0,m:0,j:0}}]},
{q:"朋友推荐稳赚的副业投资要投5万。",t:"恶魔",o:[
  {t:"不投天下没有稳赚的",s:{h:0,g:0,s:0,m:0,j:1}},{t:"小额试试看",s:{h:0,g:0,s:0,m:0,j:0}},{t:"说得有道理投了",s:{h:0,g:0,s:0,m:0,j:0}},{t:"先调查项目再决定",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你的房贷房租占月收入比例是？",t:"塔楼",o:[
  {t:"超过50%压力极大",s:{h:0,g:0,s:0,m:0,j:0}},{t:"40%左右",s:{h:0,g:0,s:0,m:0,j:0}},{t:"30%左右有压力但可控",s:{h:0,g:0,s:0,m:0,j:0}},{t:"20%以下或者没有",s:{h:0,g:0,s:0,m:1,j:0}}]},
{q:"转行需要报培训班学费2万。",t:"魔术师",o:[
  {t:"先免费学到60%确认方向再投",s:{h:0,g:0,s:0,m:0,j:1}},{t:"舍不得孩子套不着狼报了",s:{h:0,g:0,s:0,m:0,j:0}},{t:"自学省钱",s:{h:0,g:0,s:0,m:0,j:0}},{t:"找个在职的朋友带着学",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"转行第一个月就遭遇重大挫折。",t:"塔楼",o:[
  {t:"意料之中调整方案继续冲",s:{h:0,g:1,s:0,m:0,j:0}},{t:"复盘如果方向错了就止损",s:{h:0,g:0,s:0,m:0,j:2}},{t:"打电话给前同事哭一场继续",s:{h:0,g:0,s:0,m:0,j:0}},{t:"降低预期给自己更多时间",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"新行业的人都在说你听不懂的术语。",t:"隐者",o:[
  {t:"记下来每天查十个",s:{h:1,g:0,s:0,m:0,j:0}},{t:"直接问不怕丢人",s:{h:0,g:0,s:0,m:0,j:0}},{t:"先搞清哪些是真术语哪些是装逼",s:{h:0,g:0,s:0,m:0,j:0}},{t:"找个入门级的书或课程系统补",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"新公司文化跟以前完全不同极度不适应。",t:"月亮",o:[
  {t:"给自己三个月适应期",s:{h:0,g:0,s:0,m:0,j:0}},{t:"主动了解这种文化的好处",s:{h:0,g:0,s:0,m:0,j:0}},{t:"开始刷回旧行业的岗位",s:{h:0,g:0,s:0,m:0,j:0}},{t:"找到一两个投缘的同事抱团",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"前同事朋友圈晒升职加薪你刚转行降薪了。",t:"恶魔",o:[
  {t:"关掉朋友圈专注自己",s:{h:0,g:0,s:0,m:0,j:0}},{t:"有点动摇但还是继续",s:{h:0,g:0,s:0,m:0,j:0}},{t:"认真评估自己的进度是否在预期",s:{h:0,g:0,s:0,m:0,j:2}},{t:"给自己设一个止损线到时候再看",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"家人强烈反对你转行。",t:"教皇",o:[
  {t:"拿出完整计划说服他们",s:{h:0,g:0,s:0,m:0,j:0}},{t:"不说了做出成绩让他们看",s:{h:0,g:1,s:0,m:0,j:0}},{t:"他们说的可能有道理再想想",s:{h:0,g:0,s:0,m:0,j:0}},{t:"跟最支持你的那个人先谈",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你对目标行业的了解程度是？",t:"星星",o:[
  {t:"研究了半年以上认识圈内人",s:{h:1,g:0,s:1,m:0,j:0}},{t:"看了一些文章和视频",s:{h:0,g:0,s:0,m:0,j:0}},{t:"有朋友在那行聊过几次",s:{h:0,g:0,s:0,m:0,j:0}},{t:"做过行业调研写过分析报告",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你觉得目标行业最大的风险是？",t:"月亮",o:[
  {t:"行业增长放缓或泡沫",s:{h:2,g:0,s:0,m:0,j:0}},{t:"我不知道进去再说",s:{h:0,g:0,s:0,m:0,j:0}},{t:"卷不过原住民",s:{h:0,g:0,s:0,m:0,j:0}},{t:"入行门槛高需要长时间积累",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你有没有在目标行业做过实际项目？",t:"魔术师",o:[
  {t:"做过付费项目或实习",s:{h:1,g:0,s:0,m:0,j:1}},{t:"做过自己的练习项目",s:{h:0,g:0,s:0,m:0,j:0}},{t:"完全没有",s:{h:0,g:0,s:0,m:0,j:0}},{t:"帮朋友做过没收钱",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你身边有多少在目标行业工作的朋友？",t:"教皇",o:[
  {t:"五个以上经常交流",s:{h:2,g:0,s:1,m:0,j:0}},{t:"三四个偶尔聊聊",s:{h:0,g:0,s:0,m:0,j:0}},{t:"一两个",s:{h:0,g:0,s:0,m:0,j:0}},{t:"一个都没有",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"行业社交场合你只认识邀请你的人。",t:"教皇",o:[
  {t:"找两三个聊得来的深聊",s:{h:0,g:0,s:1,m:0,j:0}},{t:"全场social加满微信",s:{h:0,g:0,s:0,m:0,j:0}},{t:"角落刷手机等散场",s:{h:0,g:0,s:0,m:0,j:0}},{t:"找到关键人物集中攻破",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"从零学一个全新技能你的策略是？",t:"魔术师",o:[
  {t:"拆解顶尖案例的底层逻辑再动手",s:{h:0,g:0,s:0,m:0,j:0}},{t:"报个系统课程",s:{h:0,g:0,s:0,m:0,j:0}},{t:"直接做项目遇到问题再学",s:{h:0,g:1,s:0,m:0,j:0}},{t:"找一个mentor带着学",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"面试官问你为什么转行你的真实原因是？",t:"正义",o:[
  {t:"看到了新行业的结构性机会",s:{h:0,g:0,s:0,m:0,j:0}},{t:"现在的行业实在干不下去了",s:{h:0,g:0,s:0,m:0,j:0}},{t:"我的能力在新行业更有价值",s:{h:0,g:0,s:0,m:0,j:0}},{t:"想尝试不同的生活方式",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你上一次主动学新东西是什么时候？",t:"星星",o:[
  {t:"今天",s:{h:1,g:0,s:0,m:0,j:0}},{t:"这周",s:{h:0,g:0,s:0,m:0,j:0}},{t:"上个月",s:{h:0,g:0,s:0,m:0,j:0}},{t:"记不清了",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你最大的可迁移能力是什么？",t:"力量",o:[
  {t:"解决复杂问题的系统思维",s:{h:0,g:0,s:0,m:0,j:0}},{t:"跟各种人打交道的能力",s:{h:0,g:0,s:0,m:0,j:0}},{t:"说不清什么都会一点",s:{h:0,g:0,s:0,m:0,j:0}},{t:"快速学习和适应的能力",s:{h:0,g:0,s:0,m:0,j:0}}]},
{q:"你有可以立刻变现的副业技能吗？",t:"魔术师",o:[
  {t:"有而且已经在赚钱了",s:{h:1,g:0,s:0,m:2,j:0}},{t:"有但还没开始做",s:{h:0,g:0,s:0,m:0,j:0}},{t:"好像没有",s:{h:0,g:0,s:0,m:0,j:0}},{t:"正在培养中",s:{h:0,g:0,s:0,m:0,j:0}}]},
];

// ── MODULAR ENDING ENGINE ──
// 4 exit roasts per industry, 4 enter roasts per industry
// body templates by dimension, conclusion templates
// Hash-based selection → 250+ unique combos per pair

const EXS={
internet:["你以为离开互联网是解放？是互联网先不要你的。35岁优化潮里你那句「主动离职」骗得了朋友圈骗不了HR。","你在互联网学到的最有用的技能是什么？做PPT和画大饼。可惜新行业不吃这套。","互联网给了你高薪也给了你幻觉——觉得自己什么都懂。其实你只是懂怎么在风口上站着不摔下来而已。","你带着互联网人特有的傲慢来到了新世界。三个月后你会发现「赋能」「闭环」「打法」在这里是外语。"],
ai:["从AI出来分两种：真大佬和蹭风口连transformer都拼不对的。你看起来不太像第一种。","你在AI行业待了两年。简历上写的是「AI产品经理」，做的是「催算法团队交模型的人」。","AI行业给你的不是技术是焦虑。你每天都怕被取代但从来没搞清楚自己到底在做什么。","你以为自己是AI从业者其实你只是AI行业的消费者。会用ChatGPT不算AI经验。"],
finance:["金融人转行的核心幻觉是觉得自己什么都能干。你会的只有PPT和Excel这两样送外卖用不上。","你在金融行业学到了一个重要技能：用复杂的术语包装简单的事情。可惜新行业需要你把复杂的事做简单。","金融给了你西装和咖啡但没给你任何可迁移的硬技能。你的核心竞争力是「看起来很专业」。","你的金融背景让你习惯了高薪和体面。新行业会同时剥夺这两样东西。"],
film:["影视出来的人总说自己有创意和审美。但你的创意在甲方眼里叫想多了你的审美在工程师眼里叫改不了。","你在影视行业学会了三件事：熬夜、被甲方PUA、以及一种莫名其妙的优越感。这三样在新行业全都用不上。","影视人最大的错觉是觉得自己的行业很特别。醒醒你只是一个被拖欠过工资的乙方。","你带着一身文艺气质离开了影视行业。新行业的人看你的眼神像看一个穿错衣服来上班的人。"],
game:["游戏行业出来觉得自己懂产品懂用户懂运营。你只懂怎么氪金和让别人氪金适用范围比你想的窄。","你在游戏公司熬过的夜比你玩过的游戏还多。可惜新行业不会因为你能通宵就高看你一眼。","游戏行业让你以为工作可以很有趣。新行业会告诉你什么叫真正的无聊。","你的简历上写满了DAU和LTV但面试官只想问你会不会用Excel。"],
education:["教育出来的你最大的问题是太习惯当那个对的人了。新行业没人听你讲道理只看结果。","你在教育行业最大的收获是耐心。坏消息是新行业不需要耐心需要速度。","教育人转行最尴尬的是你总想「教」别人。可你在新行业是最需要被教的那个人。","你习惯了学生叫你老师。新行业里你是学生而且是最差的那个。"],
medical:["医疗出来的你专业确实过硬——可惜新行业不看执业资格证看的是你能不能在没有SOP的世界自己做决策。","你在医疗行业学到了严谨但新行业需要的是灵活。你的严谨在这里叫「太慢了」。","医疗人最大的优势是不怕苦。最大的劣势是只会按流程办事。","你以为救过人就什么都能做。新行业不需要你救人需要你赚钱。"],
realestate:["地产人转行就像从正在沉的船跳到另一艘。区别是这次你连船长微信都没有。","你在地产最值钱的东西是客户资源。可惜你的客户在新行业一个都用不上。","地产行业教会你最多的是喝酒。这个技能在新行业的适用场景正在快速缩小。","你带着地产人特有的豪气来到新行业。三个月后你连打车都开始计较了。"],
food:["从餐饮出来最宝贵的经验？凌晨三点还清醒？恭喜这技能哪儿都用得上——因为你还是得加班。","餐饮教会你的是服务意识。问题是新行业不需要你端盘子需要你端得出方案。","你在餐饮行业吃过的苦比你卖出去的菜还多。好消息是新行业的苦你也吃得下去。","餐饮人转行最大的优势是不怕累。最大的劣势是除了不怕累你也没什么别的优势了。"],
media:["自媒体人转行最尴尬的是简历上全是百万播放十万粉面试官只问：你能做什么具体的事？","你在自媒体学到的核心技能是追热点。可惜新行业的热点你完全看不懂。","自媒体让你习惯了一个人干所有事。新行业需要你跟团队配合你完全不会。","你的粉丝数在简历上很好看但HR不会关注你的账号。他们关注你会不会用飞书。"],
gov:["从体制内出来最大的culture shock不是996是没人叫你老师了。请示领导在私企不是美德是无能。","你在体制内学到了写材料和开会。好消息：新行业也要写材料和开会。坏消息：内容完全不一样。","体制内给你的最大财富是稳定感。这种稳定感在你离开的那一刻就碎了。","你习惯了等领导指示才行动。新行业叫这种行为没有主观能动性。"],
manufacture:["制造业出来的你吃苦耐劳没问题。问题是新行业需要你发朋友圈做PPT假装对赋能不反感。","你在工厂学到的是流程管理。可惜新行业的流程不是你熟悉的那种流程。","制造业给了你实打实的技术底子。问题是这些技术在新行业里没人需要。","你的双手能操作精密机器但操作不了Excel的透视表。这在新行业是致命的。"],
ecommerce:["电商人最大的幻觉：以为自己懂互联网。你懂的是找货源和投千川。","你在电商行业最大的成就是ROI做到了1.2。这个数字在新行业完全没有意义。","电商教会你最多的是看数据。可惜你看的数据和新行业的数据完全不是一个东西。","你从电商出来带着一身运营经验。新行业的人听到运营想到的是你发优惠券。"],
law:["律师转行最可怕的点：你太理性了。新行业需要执行力可你发个方案都要review三遍免责声明。","你在法律行业学到了严谨的逻辑思维。问题是新行业有时候需要的不是逻辑是直觉。","律师最大的可迁移技能是沟通。但你的沟通方式是「根据XX条规定」没人想听这个。","你习惯了everything in writing。新行业很多事情是口头说了就算。这让你极度不安。"],
consulting:["咨询出来有种迷之自信觉得什么行业都懂。真相是什么都懂皮毛PPT再漂亮也不会自己执行。","你在咨询公司学到了方法论。可惜方法论不能帮你在新行业活下来执行力才能。","咨询给你的最大幻觉是你是专家。你不是专家你是一个会做PPT的信息搬运工。","你习惯了站在高处给建议。新行业需要你撸起袖子自己干这个落差你受不了。"],
design:["设计师转行总觉得审美是通用能力。你的审美很好——好到嫌弃新公司的一切包括logo工位和薪资。","你在设计行业最大的收获是品位。最大的损失是你觉得所有不好看的东西都不值得做。","设计师最大的可迁移能力是创造力。最大的不可迁移能力是对完美的执念。","你带着一个设计师的眼睛来到新行业。你会发现这里的一切都让你想重新设计。包括你的选择。"],
};

const ENS={
internet:["互联网2026年的态度是：你很优秀但我们要3年互联网经验。然后这岗位挂了半年。","互联网公司面试你时问的第一个问题不是你会什么而是你多大了。","你以为互联网大厂是天堂。其实是一个有免费咖啡的地狱。","互联网行业正在用AI替代一切能被替代的岗位。你猜你是不是能被替代的那种？"],
ai:["你以为AI遍地黄金？90%在做标注写prompt，9%在调参，1%改变世界。你猜你是哪个？","AI行业最讽刺的地方：用AI的人比做AI的人赚得多。而你两个都不是。","你进AI行业的方式跟所有人一样：先报个课学Python然后发现自己连for循环都写不利索。","AI行业的门槛不是技术是数学。你上次做微积分是高考那年。"],
finance:["金融欢迎你——如果你有CFA名校背景以及一个在基金当VP的爸爸。一样没有？那你来干什么？","金融行业最残酷的真相是：入门容易上升难。你能进来但永远是底层。","你以为做金融就是分析宏观经济指点江山。其实是做Excel到凌晨三点。","金融行业的社交门槛比专业门槛高。你的酒量和你的能力一样重要。"],
film:["影视入行方式：认识导演给导演打三年白工终于拿到执行机会然后项目黄了。循环。","影视行业最大的谎言是为了梦想。其实是为了有一天能跟别人说我是做影视的。","你进影视行业要做好两个准备：长期没钱和长期被否定。","影视行业不缺有才华的人缺的是有才华还愿意被PUA的人。你愿意吗？"],
game:["游戏看起来很酷对吧？等你发现做自己喜欢的游戏意思是通宵改别人喜欢的游戏你就不觉得了。","游戏行业996不是bug是feature。你的热爱会在第三个通宵后变成厌恶。","你以为做游戏是创造快乐。其实是创造氪金点。你的良心准备好了吗？","游戏行业对新人的态度：先做两年测试再说。什么你不想做测试？那你来干什么？"],
education:["你觉得教育稳定？双减棺材板都压不住前辈的哭声。现在最稳定的只有——持续不稳定。","教育行业最大的矛盾：最需要优秀人才的行业给的薪资最低。你的热情能撑多久？","你进教育行业是为了改变世界。三个月后你会发现连一个家长的观念都改变不了。","教育行业需要的不是你的才华是你的耐心。无限的耐心。你有吗？"],
medical:["医疗门槛不是你想迈就迈。本硕博加规培加住院医等你出师同龄人已被优化两轮。","医疗行业最残酷的地方：你需要十年才能入门但你的存款撑不过两年。","你想转医疗？先问问自己能不能接受35岁还在当学生这个事实。","医疗行业是世界上最抗周期的行业。代价是你也要抗住十年不赚钱的周期。"],
realestate:["2026年主动进地产？这种勇气上次出现还是泰坦尼克号上那个说这船沉不了的。","地产行业正在从黄金时代进入废铜烂铁时代。你选了个好时候进来。","你进地产行业的时候行业老人正在跑路。你猜他们知道什么你不知道的？","地产行业唯一不变的是变化。以及——永远有人觉得自己能抄底。"],
food:["餐饮生存法则：位置口味成本控制。外行搞对一样算运气搞对两样算命好。","餐饮行业的真相是：十个开店的九个亏最后一个只是还没亏。","你以为开个店就能当老板。其实你只是给房东和平台打工的另一种方式。","餐饮行业最不缺的是创意。最缺的是能活过第一年的现金流。"],
media:["自媒体零门槛竞争对手是——每个有手机的人。你凭什么被看见？","自媒体最大的骗局：看起来自由其实是7x24小时被算法奴役。","你以为做自媒体是表达自己。其实是揣摩算法喜欢什么然后变成那个样子。","自媒体行业每天产生的内容比人类历史上所有书籍加起来还多。你的内容凭什么被看见？"],
gov:["体制内赛道：考公排名面试政审等通知没上继续考。这不是转行是修行。","体制内最大的幻觉是稳定。真正的稳定是你的能力不会因为换个地方就归零。","你考公是为了稳定还是为了逃避？这个问题你最好想清楚。","考公上岸只是开始。你以为的安稳生活其实是另一种形式的内卷。"],
manufacture:["制造业需要能下车间的人不是你简历上的互联网黑话。赋能产业链？先学看图纸。","制造业最大的门槛不是技术是你能不能接受这个行业的节奏——慢但稳。","你穿着白衬衫来到工厂。三天后你会明白为什么这里的人都穿工服。","制造业需要的是能扎下来的人。你能在一个没有咖啡机的地方待三年吗？"],
ecommerce:["电商创业存活率不到10%。连亏三个月你就理解为什么电商老板都没睡过觉。","电商行业最大的谎言是躺赚。真相是你躺着的时候竞争对手也没睡。","你以为电商就是开个网店卖东西。其实是选品定价物流客服售后运营全都要做还要会投广告。","电商行业的门槛低到人人都能进来。这也是为什么人人都在亏钱。"],
law:["法律头三年你不是律师是助理的助理。日常翻案例打印材料忍受合伙人脾气。","法律行业最大的误解是正义。最大的真相是账单。","你以为做律师是匡扶正义。其实是帮客户找到对他最有利的法律条款。","法律行业的上升通道非常明确：名校+大所+十年=合伙人。你哪一个都不是。"],
consulting:["咨询公司：先学把一句话拆成一页PPT然后学用术语说废话最后学出一个你自己都不信的方案。","咨询行业最大的秘密是没有人真正懂行业。大家都是现学现卖你也可以。","你进咨询是为了快速了解各行各业。三年后你发现自己什么行业都了解一点但什么都不精。","咨询公司招你不是因为你聪明是因为你便宜而且愿意加班。"],
design:["设计对转行人最残酷的点：你做三天的稿甲方三秒否掉。我不知道要什么但不是这个。","设计行业正在被AI冲击。你来的时候可能已经来晚了。","你以为做设计是表达自我。其实是表达甲方。甲方说好看才算好看。","设计行业最不缺的是有才华的人。最缺的是能忍受甲方的有才华的人。"],
};

// Body templates by dimension and tier
const BBAD={
h:["你带过来的那点技术底子在新行业面前像一把生锈的瑞士军刀——看着什么都能做实际上什么都做不好。新同事两周完成的活你要一个月。你的经验在这里不叫经验叫思维定势。","你以为技能是可迁移的结果发现从上个行业带来的技能在这里通通过期了。就像带了一箱旧手机壳到了新手机的时代一个都扣不上。","你在上个行业积累的所有硬实力在这里约等于零。最羞耻的时刻是实习生教你用工具时你假装的那个微笑。你开始怀疑过去十年是不是一场幻觉。","你花了两个月补课自以为够了。结果第一个项目交付时发现你连行业基本常识都不懂。新同事用看实习生的眼神看你你36岁了。"],
g:["你以为自己很能扛——毕竟以前天天加班。但新行业的压力不是加班那种熟悉的压力是一种我完全不知道自己在干什么还要假装知道的存在性危机。第三个月你在厕所哭了。","你熬过了最难的前三个月然后发现后面每个月都是最难的。你一直告诉自己再坚持一下直到坚持本身变成了逃避——你不是在坚持是不敢承认自己错了。","你用120%的力气投入新行业加班学习social一个不落。半年后身体先于意志投降：失眠焦虑周日晚上胃痛。你终于理解了——努力不是万能的选择才是。","新行业的节奏让你窒息。以前你是团队里最能扛的人现在你是最先崩溃的。因为这里的压力不是你习惯的那种。你的抗压是对旧压力的抗压。"],
s:["你在新行业加了三百个微信参加了二十个饭局。但这些人脉在你需要帮助时一个都用不上。因为人脉的本质是价值交换而你在新行业——暂时没有价值。","你带着上个行业的通讯录转行发现这些关系完全失效。前同事愿意帮你聊人生但没人能帮你入行。你开始建设新人脉可信任需要时间——你最缺的就是时间。","你以为社交能力是万能的。确实你很快就认识了新行业的一堆人。问题是他们都觉得你很好聊但不会把项目交给你。因为你还没有证明自己。","你在新行业没有任何社交资本。以前你是圈子里的人现在你是圈子外面趴着看的人。这种落差比降薪更让你难受。"],
j:["你做了详细的行业研究写了完整的转行计划逻辑无懈可击。唯一的问题是：你研究的是这个行业三年前的样子。等你入场风口已过红利已尽赛道已卷。你不是判断力差是信息差太大。","你以为自己了解目标行业——看了很多文章听了几场分享跟两个从业者聊过天。入职后发现这些信息全是幸存者偏差。那些没成功的人不会写文章告诉你他们有多惨。","你选了一个看起来对但实际上错的方向。这个方向三年前确实是风口现在已经是红海。你的入场时间刚好是别人离场的时间。","你做了一个完美的决策模型然后选了一个完美的错误方向。你的分析能力没问题问题是你分析的数据全是过时的。"],
m:["你低估了转行的经济成本。不仅是降薪——培训费社交费试错期的生活费全部叠加。你的存款像沙漏里的沙越看越焦虑。焦虑让你无法学习无法学习让你无法产出。死循环。","月光族转行就是高空走钢丝不挂绳。你没有安全垫没有退路每天都在要不要回去的纠结中度过。精神内耗比工作本身还累。最终你输给的不是能力是账户余额。","你的经济状况不允许你失败。但转行这件事本身就意味着大概率的短期失败。你需要的是时间但你买不起时间。","钱花完了梦也该醒了。你在第四个月发现自己连下个月房租都凑不齐。你打开招聘APP搜了一下旧行业的岗位。系统说适合你的岗位有0个。"],
};

const BGOOD={
h:["你花了六个月补齐新行业的技能缺口然后用上个行业的方法论降维打击了一把。新同事的评价从转行来的能行吗变成了这人是真的猛。技能可以学但思维方式是你的护城河。","你带来的不只是经验是一套完全不同的问题解决框架。当所有人都用同一种思路竞争时你从侧面撕开了一个口子。老板说你是团队里最不像这个行业的人也是最有价值的人。","你的跨界知识在新行业变成了独特优势。因为你能看到这个行业里的人看不到的问题。这就是降维打击——不是你比他们强是你的视角不一样。"],
g:["前六个月你经历了降薪被质疑做错项目差点放弃。但你没走。不是因为乐观是因为知道回去更惨。这种退无可退的狠劲最终变成了核心竞争力——新行业最稀缺的不是天才是不会被打跑的人。","你被拒绝了无数次方案被否了无数版。但每次被打倒都会爬起来。一年后回头看你的成功不是因为比别人聪明是因为比别人扛得久。","所有人都劝你放弃只有你没有。你像一颗钉子一样钉在新行业里。两年后你成了团队里资历最浅但最难被替代的人。"],
s:["你做了一件聪明事：没闷头学技术而是用社交能力迅速打入了新行业的核心圈子。你找到了mentor拿到了内推获得了第一个项目机会。技术可以补但被信任的机会不能补。","你发现自己最大的价值不是成为新行业的专家而是成为两个行业之间的翻译官。你帮新行业理解旧行业的需求帮旧行业找到新行业的解决方案。这个位置只有你能坐。","你的人脉网络在转行中发挥了关键作用。不是直接帮你找工作而是帮你快速理解了新行业的潜规则。省了你至少一年的试错时间。"],
j:["你没有盲目冲进去而是花了三个月研究行业地图找到了一个被所有人忽略的细分方向。这个方向恰好需要你上个行业的经验。当别人还在卷主赛道的时候你已经在细分领域站稳了脚跟。","你不是最努力的也不是最聪明的但你是最会选的。你避开了所有看起来光鲜但已过巅峰的方向精准踩中了一个正在起飞的赛道。两年后赛道爆发你已经在里面了。这不是运气。","你做了一个大多数人不敢做的判断——选了一个当时没人看好的方向。所有人都说你疯了。两年后市场证明你是对的。你的判断力是你最值钱的资产。"],
m:["你做了一件大多数人做不到的事：攒了够撑一年的生活费才动手转行。这笔钱给了你别人没有的奢侈品——时间。你有时间试错有时间学习有时间等待。当别人因为经济压力被迫回去的时候你还在场上。留在场上就是最大的竞争力。","充足的存款让你在转行时保持了清醒。你没有因为缺钱而接受一个不合适的机会也没有因为焦虑而做出错误决策。经济安全感是理性决策的前提你证明了这一点。"],
};

const CBAD=["你的转行故事到这里就结束了。不是因为你不够努力而是因为你在错误的时间做了错误的选择。如果你还想再试一次——先把上面标红的短板补齐至少攒够一年生活费在目标行业做三个月兼职验证后再行动。冲动是魔鬼。","最终你在第N个月打开了招聘APP搜索了旧行业的岗位。系统显示：该岗位要求年龄35以下。你关掉了APP站在窗前发了很久的呆。","转行不是不可以但不是现在的你不是现在的方式。你需要的不是勇气是准备。你需要的不是梦想是计划。你需要的不是离开是先在原地变强。","你把这次失败归结为运气不好。但你心里清楚——你在出发之前就注定了这个结局。因为你从来没有真正准备好过。"];
const CGOOD=["你赢了。但你知道这不是运气——是你在所有人都质疑你的时候坚持了下来。前同事看你的朋友圈酸了。你的收入超过了从前。当然加的班也超过了从前。但你知道这次不一样——这次你是为自己加的班。","战车牌预示前行。但记住真正的考验在落地执行。你已经证明了自己的判断力现在需要的是持续投入和保持清醒。不要因为开局顺利就放松警惕。最难的不是转行成功是转行之后持续成功。","两年后你已经不再被称为转行的人了。你就是这个行业的人。那些曾经质疑你的人现在在问你：我也想转行你觉得我应该怎么做？你笑了笑说了一句对方听不懂的话：先问问自己能亏多少。"];

function hashScore(sc){return(sc.h*7+sc.g*13+sc.s*17+sc.m*23+sc.j*29+sc.h*sc.j+sc.g*sc.m);}

function rp(arr){return arr[Math.floor(Math.random()*arr.length)];}

function getDom(sc){
  const d=[{k:"h",v:sc.h},{k:"g",v:sc.g},{k:"s",v:sc.s},{k:"j",v:sc.j},{k:"m",v:sc.m}];
  d.sort(function(a,b){return b.v-a.v;});
  return d[0].k;
}

function getEnding(from,to,sc){
  var total=sc.h+sc.g+sc.s+sc.m+sc.j;
  var tier=total<=17?"bad":"good";
  var dom=getDom(sc);
  var fi=null,ti=null;
  for(var i=0;i<IND.length;i++){if(IND[i].id===from)fi=IND[i];if(IND[i].id===to)ti=IND[i];}
  var h=hashScore(sc);
  var exArr=EXS[from]||EXS.internet;
  var enArr=ENS[to]||ENS.internet;
  var exitR=rp(exArr);
  var enterR=rp(enArr);
  var bodyPool=tier==="bad"?BBAD[dom]||BBAD.j:BGOOD[dom]||BGOOD.j;
  var bodyR=rp(bodyPool);
  var concPool=tier==="bad"?CBAD:CGOOD;
  var concR=rp(concPool);
  var ttBad=["转行阵亡通知书","职业生涯翻车现场","转行失败实录","命运之塔崩塌","前路尽头","转行血泪史","职场坠落报告","梦碎新行业","转行翻车日志","此路暂时不通","一张坏牌","转行事故现场"];
  var ttGood=["逆天改命实录","命运战车启动","转行封神记","跨界逆袭传","新赛道通关","破局者报告","第二曲线起飞","柳暗花明记","跨界幸存者","逆风翻盘","新世界的入场券"];
  var tlBad=["你的勇气值得表扬但能力不值得","恭喜你从一个坑跳进了另一个坑","你的简历上又多了一段不想提的经历","理想很丰满现实很骨感","你为新行业贡献了一个失败案例","你的转行故事可以拍成悲剧片","别人的转行是蜕变你的是车祸现场","你证明了转行确实有风险而且风险还不小","你的勇气跑在了能力前面","先回去练级吧少侠","这一局输了但还能再开一局"];
  var tlGood=["你用能力堵住了所有人的嘴","你赢了但代价是把命卖给另一个行业","你证明了选择大于努力","所有人都以为你疯了只有你知道自己在做什么","你的跨界经验成了最大的竞争力","你是转行成功率里那11%的人","前同事看你的朋友圈酸了","你把不可能变成了可能","你活下来了这就够了"];
  var tt,tl;
  if(tier==="bad"){tt=rp(ttBad);tl=rp(tlBad);}
  else{tt=rp(ttGood);tl=rp(tlGood);}
  var N=sc.m<1?"三":sc.m<2?"五":"八";
  concR=concR.replace("第N个月","第"+N+"个月");
  var body=exitR+"\n\n你冲进了"+ti.n+"。"+enterR+"\n\n"+bodyR+"\n\n"+concR;
  return{tt:tt,tl:tl,body:body,tier:tier,total:total,fi:fi,ti:ti,sc:sc};
}

// ── UI COMPONENTS ──
function Frame({children,style,accent}){
  var c=accent||gold;
  return(
    <div style={Object.assign({position:"relative",border:"1px solid "+c+"33",borderRadius:2,padding:"28px 20px",background:"rgba(12,12,14,0.95)",overflow:"hidden"},style||{})}>
      {[[0,0],[1,0],[1,1],[0,1]].map(function(p,i){
        var pos={};if(p[0])pos.right=0;else pos.left=0;if(p[1])pos.bottom=0;else pos.top=0;
        return <svg key={i} width="28" height="28" viewBox="0 0 28 28" style={Object.assign({position:"absolute",transform:"rotate("+i*90+"deg)",opacity:0.35},pos)}><path d="M0,0 L14,0 L14,1.5 L1.5,1.5 L1.5,14 L0,14Z" fill={c}/><circle cx="5" cy="5" r="1.2" fill={c}/></svg>;
      })}
      {children}
    </div>
  );
}

function Divider({color}){return <div style={{textAlign:"center",margin:"14px 0",color:color||goldDim,fontSize:10,letterSpacing:8}}>{"· \u2726 ·"}</div>;}

function ResultPage({ending,go,setToI,setFromI,setSc,setQi,setEnding,setHistory}){
  var viewState=useState("outcome");
  var view=viewState[0],setView=viewState[1];
  var isBad=ending.tier==="bad";
  var accent=isBad?"#EF4444":"#22C55E";
  var accentBg=isBad?"rgba(239,68,68,0.06)":"rgba(34,197,94,0.06)";
  var accentBorder=isBad?"rgba(239,68,68,0.15)":"rgba(34,197,94,0.15)";
  var accentGlow=isBad?"0 0 60px rgba(239,68,68,0.07)":"0 0 60px rgba(34,197,94,0.07)";
  var reset=function(){setSc({h:0,g:0,s:0,m:0,j:0});setQi(0);setEnding(null);setHistory([]);};

  var traits={h:{label:"硬实力",max:8,low:"技能迁移不足",high:"跨界技能成型"},g:{label:"抗压",max:8,low:"压力阈值偏低",high:"能扛住落差"},s:{label:"人脉",max:8,low:"新圈层缺入口",high:"会借力入局"},m:{label:"存款",max:4,low:"现金缓冲太薄",high:"试错时间充足"},j:{label:"判断力",max:10,low:"信息差偏大",high:"方向判断清醒"}};
  var dims=[{k:"h",v:ending.sc.h},{k:"g",v:ending.sc.g},{k:"s",v:ending.sc.s},{k:"j",v:ending.sc.j},{k:"m",v:ending.sc.m}];
  dims.sort(function(a,b){return b.v-a.v;});
  var dom=dims[0].k;
  var dimsWeak=dims.slice().sort(function(a,b){return(a.v/traits[a.k].max)-(b.v/traits[b.k].max);});
  var weak=dimsWeak[0].k;

  var guidanceCards={h:{cn:"魔术师",en:"THE MAGICIAN",roman:"I"},g:{cn:"力量",en:"STRENGTH",roman:"VIII"},s:{cn:"教皇",en:"THE HIEROPHANT",roman:"V"},m:{cn:"星星",en:"THE STAR",roman:"XVII"},j:{cn:"正义",en:"JUSTICE",roman:"XI"}};
  var gCard=isBad?guidanceCards[weak]:guidanceCards[dom];

  var actionMap={
    h:{bad:["在目标行业做一个低成本真实任务，别只看经验帖和课程广告。","找到一个目标行业的真实项目，哪怕免费做也要拿到交付反馈。","拆岗位JD，倒推你必须补的技能清单，逐个击破。"],good:["把已有经验包装成一个跨界案例，让新行业一眼看懂你的价值。","找到目标行业里你的技能最稀缺的那个细分方向，集中突破。","用旧行业方法论降维打击，你的视角差异就是护城河。"]},
    g:{bad:["别急着冲，先在旧行业里攒够六个月生活费再动。","找一个已经转行成功的人聊聊他最痛苦的三个月是怎么过的。","写下你能接受的最差结局。如果连最差的都能活，那就可以试。"],good:["你的韧性是最大筹码，但别浪费在错误方向上。先验证再全力投入。","给自己设三个月检查点，每个检查点评估方向是否正确。","转行是马拉松不是百米冲刺。控制节奏比拼命努力更重要。"]},
    s:{bad:["找三个目标行业的人，专门问他们见过最惨的转行案例。","不要只加微信，要创造一个让对方愿意帮你的理由。","参加一次目标行业的线下活动，看看真实的从业者什么状态。"],good:["你的人脉是加速器，但要用在刀刃上。找能给真实反馈的人。","人脉帮你进门，能力让你留下。入行后前三个月专注出成绩。","把弱连接变成强连接：帮别人解决真实问题比请客吃饭有用十倍。"]},
    m:{bad:["在职试水，绝不裸辞。用业余时间验证新方向。","算清楚月固定支出乘以12，这是转行前必须攒到的数字。","如果存款不够撑一年，先赚钱后转行。顺序不能反。"],good:["你有试错的资本，但不要因此放松。钱买的是时间不是懒惰的权利。","设定每月学习投入上限和成果检查点，防止温水煮青蛙。","用经济安全感换来的理性做判断，这是多数人没有的奢侈品。"]},
    j:{bad:["停止看成功案例，去找三个转行失败的人聊聊。幸存者偏差是最大陷阱。","写下你选这个行业的三个理由，然后逐条找反面证据。","如果判断全部来自网上文章和视频，你还没有真正了解这个行业。"],good:["你的判断力是最大资产。现在需要执行力来匹配它。","好的判断需要持续校准。每月跟一个圈内人聊一次更新行业认知。","你已经看得够清楚了。剩下的不是分析，是动手。"]}
  };
  var actions=actionMap[isBad?weak:dom]||actionMap.j;
  var actionTier=isBad?"bad":"good";
  var actionList=actions[actionTier]||actions;

  var tabStyle=function(id){return{flex:1,padding:"10px 0",fontSize:12,fontWeight:700,letterSpacing:2,cursor:"pointer",border:view===id?"1px solid "+gold+"88":"1px solid rgba(197,165,90,0.15)",background:view===id?"rgba(197,165,90,0.08)":"transparent",color:view===id?gold:"#6A6050",borderRadius:0,transition:"all .2s"};};

  var shareAction=function(){
    var shareText="我刚测了转行结局："+ending.tt+"！"+ending.tl+" 你也来试试 \uD83D\uDC49";
    if(navigator.share){navigator.share({title:"测测你的转行结局",text:shareText,url:window.location.href}).catch(function(){});}
    else if(navigator.clipboard){navigator.clipboard.writeText(shareText+" "+window.location.href).then(function(){alert("已复制分享文案到剪贴板");});}
  };

  return(
    <div style={{paddingTop:28,paddingBottom:60}}>
      {/* Three tabs */}
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <button onClick={function(){setView("outcome");}} style={tabStyle("outcome")}>{"结局"}</button>
        <button onClick={function(){setView("analysis");}} style={tabStyle("analysis")}>{"解读"}</button>
        <button onClick={function(){setView("guidance");}} style={tabStyle("guidance")}>{"指引牌"}</button>
      </div>

      {/* ── TAB: 结局 ── */}
      {view==="outcome"&&(
        <Frame accent={accent} style={{boxShadow:accentGlow}}>
          <div style={{textAlign:"center",marginBottom:8}}><div style={{fontSize:9,letterSpacing:6,color:goldDim}}>{"THE OUTCOME"}</div></div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"24px 16px",margin:"12px 0",border:"1px solid rgba(197,165,90,0.15)",background:"rgba(197,165,90,0.03)"}}>
            <span style={{fontSize:28,fontWeight:700,color:accent,fontFamily:"Georgia,serif",letterSpacing:4}}>{isBad?"XVI":"VII"}</span>
            <span style={{fontSize:12,letterSpacing:4,color:accent,opacity:0.6}}>{isBad?"THE TOWER":"THE CHARIOT"}</span>
            <span style={{fontSize:16,fontWeight:700,color:accent,letterSpacing:6}}>{isBad?"塔楼":"战车"}</span>
          </div>
          <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:14,alignItems:"center"}}>
            <span style={{fontSize:11,color:"#8A7F60",padding:"3px 10px",border:"1px solid rgba(197,165,90,0.12)",borderRadius:2}}>{ending.fi?ending.fi.icon+" "+ending.fi.n:""}</span>
            <span style={{color:accent,fontWeight:900,fontSize:14}}>{"\u2192"}</span>
            <span style={{fontSize:11,color:"#8A7F60",padding:"3px 10px",border:"1px solid rgba(197,165,90,0.12)",borderRadius:2}}>{ending.ti?ending.ti.icon+" "+ending.ti.n:""}</span>
          </div>
          <h2 style={{fontSize:18,fontWeight:900,color:accent,margin:"0 0 8px",textAlign:"center",lineHeight:1.5}}>{ending.tt}</h2>
          <div style={{textAlign:"center",marginBottom:12}}><span style={{fontSize:10,color:accent,background:accentBg,border:"1px solid "+accentBorder,padding:"3px 10px",borderRadius:2}}>{ending.tl}</span></div>
          <p style={{fontSize:12,color:"#6A6050",textAlign:"center",margin:0}}>{"详细原因在「解读」里。"}</p>
        </Frame>
      )}

      {/* ── TAB: 解读 ── */}
      {view==="analysis"&&(
        <Frame accent={gold}>
          <div style={{textAlign:"center",marginBottom:12}}><div style={{fontSize:9,letterSpacing:6,color:goldDim}}>{"THE ANALYSIS"}</div></div>
          <h2 style={{fontSize:18,fontWeight:900,color:gold,margin:"0 0 6px",textAlign:"center"}}>{ending.tt}</h2>
          <div style={{textAlign:"center",marginBottom:16}}><span style={{fontSize:10,color:"#8A7F60"}}>{ending.tl}</span></div>
          <Divider/>
          {/* Score bars */}
          <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:20}}>
            {[["硬实力",ending.sc.h,8],["抗压",ending.sc.g,8],["人脉",ending.sc.s,8],["存款",ending.sc.m,4],["判断力",ending.sc.j,10]].map(function(d,i){return(<div key={i} style={{flex:1,minWidth:48,textAlign:"center"}}><div style={{fontSize:8,color:"#5A5340",marginBottom:2}}>{d[0]}</div><div style={{height:2,background:"rgba(197,165,90,0.08)",borderRadius:1}}><div style={{width:Math.min(100,(d[1]/d[2])*100)+"%",height:"100%",background:accent,borderRadius:1}}/></div></div>);})}
          </div>
          {/* Analysis sections */}
          {[
            {title:"行业现状",text:ending.ti.n+"不是逃生通道，它只是另一套规则。你离开"+ending.fi.n+"后，旧经验会先贬值，再看能不能重新兑换。"},
            {title:"你的优势",text:traits[dom].high+"。这说明你真正能带走的不是头衔，而是处理问题的方式。"},
            {title:"潜在风险",text:traits[weak].low+"。短期里最容易让你动摇的，不是目标行业有多难，而是你发现自己又变回新人。"},
            {title:"转行建议",text:isBad?"先做一次小规模验证：找一个目标行业真实项目、一个圈内人、一个明确止损线。三者没凑齐之前，别急着裸跳。":"把开局优势落到作品、案例和关系里。越早拿到真实反馈，越不容易被新行业的滤镜骗。"}
          ].map(function(sec,i){return(
            <div key={i} style={{padding:"12px 14px",marginBottom:10,background:"rgba(197,165,90,0.03)",border:"1px solid rgba(197,165,90,0.08)",borderRadius:4}}>
              <div style={{fontSize:13,fontWeight:700,color:gold,marginBottom:6}}>{sec.title}</div>
              <div style={{fontSize:12,lineHeight:2,color:"#8A7F60"}}>{sec.text}</div>
            </div>
          );})}
          {/* Full story */}
          <Divider/>
          <div style={{fontSize:11,color:"#5A5340",letterSpacing:1,marginBottom:8}}>{"完整结局"}</div>
          {ending.body.split("\n\n").map(function(p,i){return <p key={i} style={{fontSize:12,lineHeight:2,color:"#8A7F60",margin:"0 0 10px",textIndent:"2em"}}>{p}</p>;})}
        </Frame>
      )}

      {/* ── TAB: 指引牌 ── */}
      {view==="guidance"&&(
        <Frame accent={accent} style={{boxShadow:accentGlow}}>
          <div style={{textAlign:"center",marginBottom:8}}><div style={{fontSize:9,letterSpacing:6,color:goldDim}}>{"GUIDANCE"}</div></div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"24px 16px",margin:"12px 0",border:"1px solid rgba(197,165,90,0.15)",background:"rgba(197,165,90,0.03)"}}>
            <span style={{fontSize:28,fontWeight:700,color:accent,fontFamily:"Georgia,serif",letterSpacing:4}}>{gCard.roman}</span>
            <span style={{fontSize:12,letterSpacing:4,color:accent,opacity:0.6}}>{gCard.en}</span>
            <span style={{fontSize:16,fontWeight:700,color:accent,letterSpacing:6}}>{gCard.cn}</span>
          </div>
          <h2 style={{fontSize:18,fontWeight:900,color:accent,margin:"0 0 6px",textAlign:"center"}}>{isBad?"先别急着跳":"可以向前，但别闭眼冲"}</h2>
          <p style={{fontSize:12,color:"#8A7F60",textAlign:"center",margin:"0 0 16px"}}>{(isBad?"你现在最该补的是":"你现在最该放大的是")}<span style={{color:accent,fontWeight:700}}>{" "+traits[isBad?weak:dom].label+" "}</span>{"。"}</p>
          {actionList.map(function(text,i){
            var titles=["第一张行动牌","第二张护身牌","第三张校准牌"];
            return(
              <div key={i} style={{padding:"12px 14px",marginBottom:10,background:"rgba(197,165,90,0.03)",border:"1px solid rgba(197,165,90,0.08)",borderRadius:4}}>
                <div style={{fontSize:13,fontWeight:700,color:gold,marginBottom:6}}>{titles[i]}</div>
                <div style={{fontSize:12,lineHeight:2,color:"#8A7F60"}}>{text}</div>
              </div>
            );
          })}
        </Frame>
      )}

      {/* Bottom actions */}
      <div style={{textAlign:"center",marginTop:14,fontSize:9,color:"#3A3520",letterSpacing:2}}>{"本测试纯属娱乐 · 转行有风险 · 冲动需谨慎"}</div>
      <button onClick={shareAction} style={{width:"100%",marginTop:10,background:gold,border:"none",color:bg,fontSize:13,fontWeight:700,padding:"14px",borderRadius:0,cursor:"pointer",letterSpacing:2}}>
        {"截图分享给想跑路的朋友"}
      </button>
      <div style={{display:"flex",gap:10,marginTop:10}}>
        <button onClick={function(){setToI(null);reset();go("toIndustry");}} style={{flex:1,background:"transparent",border:"1px solid rgba(197,165,90,0.2)",color:gold,fontSize:11,fontWeight:700,padding:"11px",borderRadius:0,cursor:"pointer",letterSpacing:2}}>{"再测一次"}</button>
        <button onClick={function(){setFromI(null);setToI(null);reset();go("intro");}} style={{flex:1,background:"transparent",border:"1px solid rgba(197,165,90,0.2)",color:gold,fontSize:11,fontWeight:700,padding:"11px",borderRadius:0,cursor:"pointer",letterSpacing:2}}>{"从头开始"}</button>
      </div>
    </div>
  );
}

function LoadingTarot(){
  var m=["命运之牌正在洗牌...","塔罗在审视你的过去...","星象正在排列你的未来...","正在计算你的存款燃烧速度...","第十三张牌翻开了..."];
  var s=useState(0),i=s[0],setI=s[1];
  useEffect(function(){var t=setInterval(function(){setI(function(p){return(p+1)%m.length;});},700);return function(){clearInterval(t);};},[]);
  return <div style={{fontSize:12,color:goldDim,letterSpacing:2}}>{m[i]}</div>;
}

// ── MAIN APP ──
export default function App(){
  var ss=useState("intro"),step=ss[0],setStep=ss[1];
  var fs=useState(null),fromI=fs[0],setFromI=fs[1];
  var ts=useState(null),toI=ts[0],setToI=ts[1];
  var scs=useState({h:0,g:0,s:0,m:0,j:0}),sc=scs[0],setSc=scs[1];
  var qs=useState(0),qi=qs[0],setQi=qs[1];
  var es=useState(null),ending=es[0],setEnding=es[1];
  var fds=useState(true),fade=fds[0],setFade=fds[1];
  var sls=useState(null),sel=sls[0],setSel=sls[1];
  var hs=useState([]),history=hs[0],setHistory=hs[1]; // [{qi,sel,scBefore}]

  var pool=useMemo(function(){var arr=Q.slice();for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=arr[i];arr[i]=arr[j];arr[j]=tmp;}return arr.slice(0,10);},[fromI,toI]);

  var go=function(n){setFade(false);setTimeout(function(){setStep(n);setSel(null);setFade(true);},280);};
  var nums=["I","II","III","IV","V","VI","VII","VIII","IX","X"];

  var goBack=function(){
    if(history.length===0)return;
    var last=history[history.length-1];
    var newH=history.slice(0,-1);
    setHistory(newH);
    setSc(last.scBefore);
    setQi(last.qi);
    go("q");
  };

  return(
    <div style={{minHeight:"100vh",background:bg,color:"#D4C9A8",fontFamily:"'Noto Serif SC','STSong','SimSun',serif",display:"flex",flexDirection:"column",alignItems:"center"}}>
      <style>{"@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700;900&display=swap');@keyframes spin{to{transform:rotate(360deg)}}*{box-sizing:border-box}body{margin:0;background:"+bg+"}"}</style>
      <div style={{width:"100%",maxWidth:420,padding:"0 16px",position:"relative",opacity:fade?1:0,transform:fade?"none":"translateY(12px)",transition:"all .3s ease"}}>

        {step==="intro"&&(
          <div style={{paddingTop:60,textAlign:"center"}}>
            <div style={{fontSize:10,letterSpacing:8,color:goldDim,marginBottom:24}}>{"✦ 转 行 命 运 测 试 ✦"}</div>
            <h1 style={{fontSize:32,fontWeight:900,lineHeight:1.3,margin:"0 0 8px",color:gold,letterSpacing:4,fontFamily:"serif"}}>{"测测你的"}</h1>
            <h1 style={{fontSize:32,fontWeight:900,lineHeight:1.3,margin:"0 0 16px",color:gold,letterSpacing:4,fontFamily:"serif"}}>{"转行结局"}</h1>
            <div style={{width:40,height:1,background:gold,margin:"16px auto",opacity:0.4}}/>
            <p style={{fontSize:14,lineHeight:2.2,color:"#9A9078",margin:"0 0 8px"}}>{"想转行"}<br/>{"但不知道对面的行业"}<br/>{"是不是也是屎坑？"}</p>
            <p style={{fontSize:12,color:"#5A5340",margin:"0 0 32px",lineHeight:1.8}}>{"十道命运之题 · 揭示你的转行宿命"}</p>
            <div style={{marginTop:20}}>
              <button onClick={function(){go("fromIndustry");}} style={{background:"transparent",border:"1px solid "+gold,color:gold,fontSize:14,fontWeight:700,padding:"13px 36px",borderRadius:0,cursor:"pointer",letterSpacing:4,transition:"all .3s"}}
                onMouseEnter={function(e){e.currentTarget.style.background=gold;e.currentTarget.style.color=bg;}}
                onMouseLeave={function(e){e.currentTarget.style.background="transparent";e.currentTarget.style.color=gold;}}>
                {"开 始 测 试"}
              </button>
            </div>
            <p style={{fontSize:10,color:"#2a2a2a",marginTop:32,letterSpacing:2}}>{"你的转行命运 由你自己揭开"}</p>
          </div>
        )}

        {(step==="fromIndustry"||step==="toIndustry")&&(
          <div style={{paddingTop:40}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
              <button onClick={function(){step==="fromIndustry"?go("intro"):go("fromIndustry");}} style={{background:"none",border:"none",color:goldDim,fontSize:12,cursor:"pointer",padding:0}}>{"< 返回"}</button>
              <span style={{fontSize:10,color:goldDim,letterSpacing:3}}>{step==="fromIndustry"?"1 / 12":"2 / 12"}</span>
            </div>
            <Frame>
              <h2 style={{fontSize:18,fontWeight:700,margin:"0 0 4px",color:gold,textAlign:"center",letterSpacing:2}}>{step==="fromIndustry"?"选择你的现状":"选择你想转入的方向"}</h2>
              <p style={{fontSize:11,color:"#6A6050",textAlign:"center",margin:"0 0 18px"}}>{step==="fromIndustry"?"你目前被困在哪个行业？":"你想跳进哪个火坑？"}</p>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:8}}>
                {IND.filter(function(ind){return step==="toIndustry"?ind.id!==(fromI&&fromI.id):true;}).map(function(ind){return(
                  <button key={ind.id} onClick={function(){if(step==="fromIndustry"){setFromI(ind);go("toIndustry");}else{setToI(ind);go("q");}}}
                    style={{background:"rgba(197,165,90,0.03)",border:"1px solid rgba(197,165,90,0.12)",borderRadius:4,padding:"12px 4px",display:"flex",flexDirection:"column",alignItems:"center",gap:4,cursor:"pointer",color:"#D4C9A8",transition:"all .25s"}}
                    onMouseEnter={function(e){e.currentTarget.style.borderColor=gold;e.currentTarget.style.background="rgba(197,165,90,0.08)";}}
                    onMouseLeave={function(e){e.currentTarget.style.borderColor="rgba(197,165,90,0.12)";e.currentTarget.style.background="rgba(197,165,90,0.03)";}}>
                    <span style={{fontSize:15,color:gold,fontFamily:"serif"}}>{ind.icon}</span>
                    <span style={{fontSize:10,fontWeight:700}}>{ind.n}</span>
                  </button>
                );})}
              </div>
              {step==="toIndustry"&&fromI&&(<div style={{marginTop:12,textAlign:"center",fontSize:10,color:"#6A6050"}}>{"你正在 "}<span style={{color:gold}}>{fromI.icon+" "+fromI.n}</span>{" 的命运中"}</div>)}
            </Frame>
          </div>
        )}

        {step==="q"&&pool[qi]&&(
          <div style={{paddingTop:40}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <button onClick={function(){if(history.length>0)goBack();else go("toIndustry");}} style={{background:"none",border:"none",color:goldDim,fontSize:12,cursor:"pointer",padding:0}}>{"< "+(history.length>0?"上一题":"返回")}</button>
              <span style={{fontSize:10,color:goldDim,letterSpacing:3}}>{(qi+3)+" / 12"}</span>
              <div style={{display:"flex",gap:4,alignItems:"center"}}>
                <span style={{fontSize:9,color:goldDim}}>{fromI&&(fromI.icon+" "+fromI.n)}</span>
                <span style={{color:"#3A3520",fontSize:9}}>{"\u2192"}</span>
                <span style={{fontSize:9,color:goldDim}}>{toI&&(toI.icon+" "+toI.n)}</span>
              </div>
            </div>
            <div style={{width:"100%",height:1,background:"rgba(197,165,90,0.08)",marginBottom:20}}>
              <div style={{width:((qi+1)/10*100)+"%",height:"100%",background:"linear-gradient(90deg,"+goldDim+","+gold+")",transition:"width .4s"}}/>
            </div>
            <Frame>
              <div style={{textAlign:"center",marginBottom:8}}><span style={{fontSize:9,letterSpacing:4,color:goldDim}}>{"\u2726 "+pool[qi].t+" \u2726"}</span></div>
              <div style={{fontSize:20,fontWeight:700,color:gold,textAlign:"center",marginBottom:4,fontFamily:"serif"}}>{nums[qi]}</div>
              <h3 style={{fontSize:15,fontWeight:400,margin:"0 0 20px",lineHeight:1.9,textAlign:"center",color:"#C4B896"}}>{pool[qi].q}</h3>
              <div style={{display:"flex",flexDirection:"column",gap:9}}>
                {pool[qi].o.map(function(opt,i){return(
                  <button key={i} onClick={function(){
                    setSel(opt.t);
                    var ns={h:sc.h+opt.s.h,g:sc.g+opt.s.g,s:sc.s+opt.s.s,m:sc.m+opt.s.m,j:sc.j+opt.s.j};
                    setHistory(history.concat([{qi:qi,sel:opt.t,scBefore:{h:sc.h,g:sc.g,s:sc.s,m:sc.m,j:sc.j}}]));
                    setSc(ns);
                    setTimeout(function(){
                      if(qi<9){setQi(qi+1);go("q");}
                      else{go("loading");setTimeout(function(){setEnding(getEnding(fromI.id,toI.id,ns));go("result");},3200);}
                    },350);
                  }} disabled={sel!==null}
                    style={{background:sel===opt.t?"rgba(197,165,90,0.1)":"rgba(197,165,90,0.02)",border:sel===opt.t?"1px solid "+gold:"1px solid rgba(197,165,90,0.1)",borderRadius:4,padding:"12px 14px",fontSize:13,color:sel===opt.t?gold:"#B0A580",cursor:sel?"default":"pointer",textAlign:"left",transition:"all .2s",fontWeight:sel===opt.t?700:400}}
                    onMouseEnter={function(e){if(!sel){e.currentTarget.style.borderColor=gold;e.currentTarget.style.background="rgba(197,165,90,0.06)";}}}
                    onMouseLeave={function(e){if(!sel||sel!==opt.t){e.currentTarget.style.borderColor="rgba(197,165,90,0.1)";e.currentTarget.style.background="rgba(197,165,90,0.02)";}}}>
                    <span style={{display:"inline-block",width:18,height:18,lineHeight:"18px",textAlign:"center",borderRadius:2,border:"1px solid rgba(197,165,90,0.15)",fontSize:9,marginRight:8,color:goldDim,fontFamily:"serif"}}>{String.fromCharCode(65+i)}</span>
                    {opt.t}
                  </button>
                );})}
              </div>
            </Frame>
          </div>
        )}

        {step==="loading"&&(
          <div style={{paddingTop:120,textAlign:"center"}}>
            <div style={{width:50,height:50,margin:"0 auto 20px",border:"1px solid "+goldDim,borderTopColor:gold,borderRadius:"50%",animation:"spin 2s linear infinite"}}/>
            <LoadingTarot/>
            <div style={{marginTop:24,display:"flex",gap:6,justifyContent:"center"}}>
              <span style={{color:goldDim,fontSize:10}}>{fromI&&(fromI.icon+" "+fromI.n)}</span>
              <span style={{color:"#3A3520",fontSize:12}}>{"\u2192"}</span>
              <span style={{color:goldDim,fontSize:10}}>{toI&&(toI.icon+" "+toI.n)}</span>
            </div>
          </div>
        )}

        {step==="result"&&ending&&<ResultPage ending={ending} go={go} setToI={setToI} setFromI={setFromI} setSc={setSc} setQi={setQi} setEnding={setEnding} setHistory={setHistory}/>}
      </div>
    </div>
  );
}
