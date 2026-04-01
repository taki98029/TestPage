// 環境を判別してバッジを表示
(function () {
  const badge = document.getElementById("envBadge");
  const hostname = window.location.hostname;

  let env = "production";
  let label = "Production";

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    env = "development";
    label = "Local Development";
  } else if (hostname.includes("develop")) {
    env = "development";
    label = "Development";
  } else if (hostname.includes("staging")) {
    env = "staging";
    label = "Staging";
  }

  badge.textContent = label;
  badge.classList.add(env);
})();
