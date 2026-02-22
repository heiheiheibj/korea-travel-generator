import os
import sys
import json
import subprocess


def generate_poster(destination, days, budget, style):
    from openai import OpenAI

    client = OpenAI(
        base_url="https://ark.cn-beijing.volces.com/api/v3",
        api_key=os.environ.get("ARK_API_KEY", "6debed9a-6f65-4865-a58b-5bed84967558"),
    )

    style_prompts = {
        "购物": "现代都市，繁华商场，购物氛围，时尚潮流",
        "美食": "美食街，韩式料理，街头小吃，诱人美食",
        "打卡拍照": "网红景点，拍照圣地，浪漫氛围，ins风格",
        "休闲度假": "海边度假，休闲放松，舒适氛围，自然风光",
        "历史文化": "传统文化，历史古迹，韩屋村，古典韵味",
    }

    base_style = style_prompts.get(style, "旅游风景，浪漫氛围")
    prompt = f"旅游海报，{destination}风景，韩国风格，{base_style}，氛围感，浪漫，竖版，精致，高品质"

    print(f"[豆包API] 正在生成{destination}海报...")

    response = client.images.generate(
        model="doubao-seedream-4-5-251128",
        prompt=prompt,
        size="2K",
        response_format="url",
        extra_body={
            "watermark": True,
        },
    )

    return response.data[0].url


if __name__ == "__main__":
    args = json.loads(sys.argv[1])
    url = generate_poster(
        args["destination"], args["days"], args["budget"], args["style"]
    )
    print(url)
