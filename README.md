# Shadowrocket Google One

## G1 Ultra 模块（订阅时启用）

- 模块（GitHub Raw，`text/plain`）
  `https://raw.githubusercontent.com/521ox/shadowrocket-google-one/d17716bf89adff107f2096a5e64401d45575df5e/G1Ultra.sgmodule`
- 脚本（GitHub Raw，`text/plain`）
  `https://raw.githubusercontent.com/521ox/shadowrocket-google-one/5ee63a457983ae99300525cdff4195c77367f0f3/g1.js`

添加方式：Shadowrocket → 配置 → 模块 → 右上角 `+` → 粘贴上面的模块 URL。二维码在部分版本无法导入，优先手动添加。

模块只包含 QUIC 阻断和脚本；不再包含 Apple 域名代理规则，`peizhi.conf` 保持 Apple `DIRECT`。

脚本的目标已改为最新的 30TB 产品 ID：

```js
["g1.ios.20tb.m.v2", "com.google.GoogleMobile.30tb.m"],
["g1.ios.30tb.ai.pro.m", "com.google.GoogleMobile.30tb.m"]
```

- `com.google.GoogleMobile.30tb.m`：Google Mobile（iOS）30TB 月付产品 ID，默认目标。
- `com.google.one.30tb.m`：Google One 30TB 月付产品 ID，备选目标；默认目标不弹旧价格时可以改这两处再试。
- 第三方验证配置（`kawhaiyoung/rule`）把 20TB v2 / 30TB AI Pro 作为源，目标候选为上述两个；该配置同时标注目标为用户提供、商店有效性未验证，付款前以 App Store 弹窗为准。

注意：新目标比旧 `g1.ios.30tb.m` 长很多；如果响应是 protobuf 二进制，直接替换会改变长度前缀，脚本可能不适用。当前脚本是原版结构，文本/JSON 响应可直接生效。

## 自用改进版（可选）

`GoogleOne.sgmodule`：同样结构，脚本 `googleone.js`，额外包含 `g1.ios.30gb.m`，没有 webhook，protobuf 只应用等长替换。

`https://cdn.jsdelivr.net/gh/521ox/shadowrocket-google-one@0bd510b4aa4cb041188721c181ee164f4bd1b7fb/GoogleOne.sgmodule`

## 配置版（备用）

`GoogleOne.conf` 仍可作为独立配置，但订阅时不需要切过去；用 G1 Ultra 模块即可。