import "./styles.css";

const sections = [
  "接口总览",
  "鉴权流程",
  "请求约定",
  "缓存策略",
  "异常处理",
  "上线清单",
  "变更记录",
];

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="shell" data-doc-mode="false">
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-mark">D</span>
        <div>
          <strong>Docs Center</strong>
          <span>内部知识库</span>
        </div>
      </div>
      <nav class="section-nav">
        ${sections.map((section, index) => `<button class="${index === 0 ? "active" : ""}" type="button">${section}</button>`).join("")}
      </nav>
      <div class="side-meta">
        <span>文档状态</span>
        <strong>同步中</strong>
      </div>
    </aside>

    <main class="workspace">
      <header class="topbar">
        <div>
          <p>平台工程 / 集成规范</p>
          <h1>API 接入与数据同步说明</h1>
        </div>
        <div class="top-actions">
          <button id="docOnlyBtn" class="ghost-btn" type="button">文档模式</button>
          <button id="focusBtn" class="primary-btn" type="button">继续阅读</button>
        </div>
      </header>

      <section class="content-grid">
        <article class="document">
          <div class="doc-toolbar">
            <span>最后更新：2026-06-16 09:40</span>
            <span>Owner: Platform</span>
            <span>v2.8.1</span>
          </div>

          <h2>1. 接口总览</h2>
          <p>
            本文档描述业务系统与外部数据服务之间的接入方式。调用方应优先使用稳定版本接口，
            并在请求头中携带应用标识、时间戳、签名和追踪 ID。所有接口默认返回 JSON，并在
            响应体内包含 <code>code</code>、<code>message</code>、<code>data</code> 三个字段。
          </p>

          <div class="note">
            <strong>实施建议</strong>
            <span>生产环境启用重试前，需要确认接口具备幂等键，避免重复写入。</span>
          </div>

          <h2>2. 鉴权流程</h2>
          <p>
            客户端在发送请求前应根据请求路径、请求体摘要和当前时间戳生成签名。服务端校验签名后，
            会继续检查应用权限、资源范围以及访问频率。签名窗口默认五分钟，超过窗口的请求将被拒绝。
          </p>

          <table>
            <thead>
              <tr>
                <th>字段</th>
                <th>位置</th>
                <th>说明</th>
                <th>必填</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>X-App-Id</td>
                <td>Header</td>
                <td>调用方应用标识</td>
                <td>是</td>
              </tr>
              <tr>
                <td>X-Timestamp</td>
                <td>Header</td>
                <td>Unix 毫秒时间戳</td>
                <td>是</td>
              </tr>
              <tr>
                <td>X-Trace-Id</td>
                <td>Header</td>
                <td>链路追踪编号</td>
                <td>建议</td>
              </tr>
            </tbody>
          </table>

          <h2>3. 请求约定</h2>
          <p>
            查询类接口应使用 GET，写入类接口应使用 POST 或 PATCH。批量写入的单批大小不应超过
            500 条记录，单次请求体建议控制在 2MB 以内。调用方需要自行处理分页游标，直到
            <code>has_more</code> 返回 false。
          </p>

          <pre><code>GET /v2/resources?cursor=next_cursor
Authorization: Bearer ***
X-App-Id: internal-doc-client</code></pre>

          <h2>4. 缓存策略</h2>
          <p>
            稳定字典类接口可缓存三十分钟，业务状态类接口缓存不应超过十秒。遇到 409 或 429 时，
            调用方应退避重试并记录完整上下文。前端页面不得假设缓存一定命中。
          </p>

          <h2>5. 上线清单</h2>
          <ul>
            <li>确认生产密钥已经写入安全配置中心。</li>
            <li>确认错误告警覆盖 401、403、409、429 与 5xx。</li>
            <li>确认灰度开关可以按租户维度回滚。</li>
            <li>确认日志中不输出密钥、签名或完整用户标识。</li>
          </ul>
        </article>

        <aside class="inspector">
          <h3>阅读上下文</h3>
          <div class="metric"><span>完成度</span><strong>68%</strong></div>
          <div class="metric"><span>待确认项</span><strong>4</strong></div>
          <div class="metric"><span>关联页面</span><strong>12</strong></div>
          <div class="progress"><span style="width: 68%"></span></div>
        </aside>
      </section>
    </main>

    <section id="playerPanel" class="player-panel pos-top-right" aria-label="视频浮层">
      <div class="video-frame">
        <video id="video" controls playsinline muted loop></video>
        <div id="videoEmpty" class="video-empty">
          <strong>视频浮层</strong>
          <span>粘贴 mp4 地址，或选择本地视频</span>
        </div>
      </div>
    </section>

    <section id="controlPanel" class="control-panel">
      <div class="control-head">
        <strong>浮层控制</strong>
        <button id="collapseBtn" class="icon-btn" type="button" aria-label="收起控制区">−</button>
      </div>
      <label>
        视频地址
        <input id="urlInput" type="url" placeholder="https://example.com/video.mp4" />
      </label>
      <div class="file-row">
        <input id="fileInput" type="file" accept="video/*" />
      </div>
      <div class="range-row">
        <span>透明度</span>
        <input id="opacityRange" type="range" min="0.08" max="1" step="0.01" value="0.42" />
        <output id="opacityValue">42%</output>
      </div>
      <div class="range-row">
        <span>大小</span>
        <input id="sizeRange" type="range" min="240" max="680" step="10" value="420" />
        <output id="sizeValue">420px</output>
      </div>
      <div class="segmented" id="positionGroup" aria-label="浮层位置">
        <button class="active" type="button" data-pos="top-right">右上</button>
        <button type="button" data-pos="bottom-right">右下</button>
        <button type="button" data-pos="top-left">左上</button>
        <button type="button" data-pos="center">居中</button>
      </div>
      <div class="command-row">
        <button id="playBtn" type="button">播放/暂停</button>
        <button id="hideBtn" type="button">隐藏视频</button>
        <button id="panicBtn" class="danger" type="button">一键纯文档</button>
      </div>
      <p class="shortcuts">快捷键：D 文档模式，V 显隐视频，空格播放，Esc 纯文档。</p>
    </section>
  </div>
`;

const shell = document.querySelector(".shell");
const video = document.querySelector("#video");
const videoEmpty = document.querySelector("#videoEmpty");
const playerPanel = document.querySelector("#playerPanel");
const controlPanel = document.querySelector("#controlPanel");
const urlInput = document.querySelector("#urlInput");
const fileInput = document.querySelector("#fileInput");
const opacityRange = document.querySelector("#opacityRange");
const opacityValue = document.querySelector("#opacityValue");
const sizeRange = document.querySelector("#sizeRange");
const sizeValue = document.querySelector("#sizeValue");
const positionGroup = document.querySelector("#positionGroup");
const docOnlyBtn = document.querySelector("#docOnlyBtn");
const focusBtn = document.querySelector("#focusBtn");
const playBtn = document.querySelector("#playBtn");
const hideBtn = document.querySelector("#hideBtn");
const panicBtn = document.querySelector("#panicBtn");
const collapseBtn = document.querySelector("#collapseBtn");

let objectUrl = "";

function setVideoSource(src) {
  video.src = src;
  videoEmpty.hidden = true;
  video.load();
}

function syncVideoPlaceholder() {
  videoEmpty.hidden = Boolean(video.currentSrc || video.src);
}

function toggleDocMode(force) {
  const next = typeof force === "boolean" ? force : shell.dataset.docMode !== "true";
  shell.dataset.docMode = String(next);
  docOnlyBtn.textContent = next ? "显示浮层" : "文档模式";
}

function toggleVideo() {
  playerPanel.classList.toggle("hidden");
  hideBtn.textContent = playerPanel.classList.contains("hidden") ? "显示视频" : "隐藏视频";
}

function syncOpacity() {
  const value = Number(opacityRange.value);
  playerPanel.style.opacity = String(value);
  opacityValue.textContent = `${Math.round(value * 100)}%`;
}

function syncSize() {
  const width = Number(sizeRange.value);
  playerPanel.style.width = `${width}px`;
  sizeValue.textContent = `${width}px`;
}

urlInput.addEventListener("change", () => {
  if (urlInput.value.trim()) {
    setVideoSource(urlInput.value.trim());
  }
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(file);
  setVideoSource(objectUrl);
});

video.addEventListener("loadedmetadata", syncVideoPlaceholder);
video.addEventListener("play", syncVideoPlaceholder);
video.addEventListener("emptied", () => {
  videoEmpty.hidden = false;
});

opacityRange.addEventListener("input", syncOpacity);
sizeRange.addEventListener("input", syncSize);

positionGroup.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-pos]");
  if (!button) return;
  const wasHidden = playerPanel.classList.contains("hidden");
  positionGroup.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  playerPanel.className = `player-panel pos-${button.dataset.pos}`;
  playerPanel.classList.toggle("hidden", wasHidden);
  syncOpacity();
  syncSize();
});

docOnlyBtn.addEventListener("click", () => toggleDocMode());
focusBtn.addEventListener("click", () => document.querySelector(".document").scrollBy({ top: 420, behavior: "smooth" }));
playBtn.addEventListener("click", () => {
  if (video.paused) {
    video.play().catch(() => {});
  } else {
    video.pause();
  }
});
hideBtn.addEventListener("click", toggleVideo);
panicBtn.addEventListener("click", () => toggleDocMode(true));
collapseBtn.addEventListener("click", () => {
  controlPanel.classList.toggle("collapsed");
  collapseBtn.textContent = controlPanel.classList.contains("collapsed") ? "+" : "−";
});

document.addEventListener("keydown", (event) => {
  if (event.target.matches("input")) return;
  if (event.key.toLowerCase() === "d") toggleDocMode();
  if (event.key.toLowerCase() === "v") toggleVideo();
  if (event.key === "Escape") toggleDocMode(true);
  if (event.code === "Space") {
    event.preventDefault();
    playBtn.click();
  }
});

syncOpacity();
syncSize();
