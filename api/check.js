// api/check.js
// ！！！名单只存在这里，前端看不到！！！

// 总报名名单（格式："姓名_手机尾号后4位"，共200个）
const allStudents = [
  "戴泽佺_0517", "戴_0001", "小戴_0002", "张三_0003"
  // 把这里替换成你的200个真实名单，格式必须严格一致
];

// 被选中的学生名单（格式同上，共100个，必须是 allStudents 里有的）
const selectedStudents = [
  "戴泽佺_0517"
  // 替换成你的100个真实入选名单
];

// 上课信息
const courseTime = "2026年7月8日 至 2026年7月14日 上午8：30-11:30";
const courseLocation = "圆形教室2";

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, tail } = req.body;
  if (!name || !tail) {
    return res.status(400).json({ error: 'Missing parameters' });
  }

  const fullId = `${name}_${tail}`;
  
  if (!allStudents.includes(fullId)) {
    return res.status(200).json({ status: 'not_found' });
  }

  if (selectedStudents.includes(fullId)) {
    return res.status(200).json({
      status: 'selected',
      time: courseTime,
      location: courseLocation
    });
  } else {
    return res.status(200).json({ status: 'not_selected' });
  }
}