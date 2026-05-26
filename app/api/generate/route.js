const MODEL = "deepseek-chat";
const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";

function buildPrompt({ direction, platform, audience, goal, hotspots }) {
  return `你是一个短视频选题策划师，擅长小红书、抖音、视频号、B站内容选题，尤其擅长 AI短剧、文博、历史故事、小说推文、修仙短剧、农村爽文方向。

用户输入：
账号方向：${direction}
发布平台：${platform}
目标人群：${audience}
内容目标：${goal}
热点素材：${hotspots}

请输出一份今天可用的短视频选题报告。

输出格式：

一、今日推荐选题总览
给出 10 个选题标题，按推荐优先级排序。

二、详细选题方案
每个选题包含：
1. 选题标题
2. 为什么可能有流量
3. 黄金 3 秒开头
4. 视频结构，控制在 15-30 秒
5. 画面建议
6. 是否适合 AI 生成
7. 制作难度，1-5 分
8. 流量潜力，1-5 分
9. 风险提醒
10. 推荐优先级

三、最推荐今天先做的 3 个
说明原因。

四、标题备选
再给 10 个适合小红书或抖音的标题。

五、发布建议
给出发布时间、封面建议、评论区引导。`;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { direction, platform, audience, goal, hotspots } = body;

    if (!direction || !direction.trim()) {
      return Response.json({ error: "账号方向不能为空" }, { status: 400 });
    }

    if (hotspots && hotspots.length > 3000) {
      return Response.json({ error: "热点素材不能超过3000字" }, { status: 400 });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "服务未配置 API Key，请联系管理员" },
        { status: 500 }
      );
    }

    const prompt = buildPrompt({
      direction: direction.trim(),
      platform: platform || "抖音",
      audience: audience || "普通用户",
      goal: goal || "涨粉",
      hotspots: hotspots || "暂无",
    });

    const response = await fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "user", content: prompt },
        ],
        temperature: 0.8,
        max_tokens: 4096,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("DeepSeek API error:", response.status, errText);
      return Response.json(
        { error: "AI 服务调用失败，请稍后重试" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    return Response.json({ content });
  } catch (error) {
    console.error("Generate API error:", error);
    return Response.json(
      { error: "生成失败，请稍后重试" },
      { status: 500 }
    );
  }
}
