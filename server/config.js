/**
 * 奖品设置
 * type: 唯一标识，0是默认特别奖的占位符，其它奖品不可使用
 * count: 奖品数量
 * title: 奖品描述
 * text: 奖品标题
 * img: 图片地址
 */
const prizes = [
  {
    type: 0,
    count: 1000,
    title: "",
    text: "特别奖"
  },
  {
    type: 1,
    count: 1,
    text: "特等奖",
    title: "三亚双人行+5天假期",
    img: "../img/prize_1_1.jpg"
  },
  {
    type: 2,
    count: 2,
    text: "一等奖",
    title: "iPhone17promax 512G",
    img: "../img/prize_2_1.jpg"
  },
  {
    type: 3,
    count: 3,
    text: "二等奖",
    title: "iPad Air/戴森扫地机器人/索尼ZVE10",
    img: "../img/prize_3_1.jpg"
  },
  {
    type: 4,
    count: 4,
    text: "三等奖",
    title: "大疆packet3/小米电视65寸/任天堂switch2/影石insta360 Acepro",
    img: "../img/prize_4_1.jpg"
  },
  {
    type: 5,
    count: 5,
    text: "四等奖",
    title: "佳能照片打印机/富士wide400/柏翠咖啡机/小米足浴器/迪卡侬山地自行车",
    img: "../img/prize_5_1.jpg"
  },
  {
    type: 6,
    count: 15,
    text: "五等奖",
    title: "微波烤箱一体机/美菱茶吧机/小熊和面机/小米踢脚线取暖器/京东卡500元/围炉煮茶器/刮刮乐/九阳空气炸锅/露营套装/小熊多功能料理锅",
    img: "../img/prize_6_1.jpg"
  }
];

/**
 * 一次抽取的奖品个数与prizes对应
 */
const EACH_COUNT = [1, 1, 1, 1, 1, 1, 5];

/**
 * 卡片公司名称标识
 */
const COMPANY = "MoShang";

module.exports = {
  prizes,
  EACH_COUNT,
  COMPANY
};
