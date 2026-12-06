
    //引用离线地图
    const map = L.map('map', {
    center: [30.05, 112.25],
    zoom: 6,
    minZoom: 6,
    maxZoom: 8,
    zoomControl: true,
});

    // 加载本地瓦片，完全离线
    const base = L.tileLayer('../map/tiles/vec/{z}/{x}/{y}.png', {
    minZoom: 6, maxZoom: 8, maxNativeZoom: 8,
});
    const labels = L.tileLayer('../map/tiles/cva/{z}/{x}/{y}.png', {
    minZoom: 6, maxZoom: 8, maxNativeZoom: 8,
    pointerEvents: 'none',
});
    const disasters = [
    {
        name: "1954年长江流域性特大洪水",
        reason: "汛期洪峰接连出现、干堤险情不断、启用荆江分洪区",
        active: "加固堤防与分蓄洪区建设、流域统一调度、加强汛情监测",
        x: 112.25,
        y: 30.05
    },
    {
        name: "1976年唐山7.8级大地震",
        reason: "7.8级强震震中位于人口稠密工业城区、市区92%居民楼严重破坏",
        active: "建筑抗震设防、地震监测预警、应急避难场所与演练",
        x: 118.18,
        y: 39.63
    },
    {
        name: "1987年大兴安岭5·6特大火灾",
        reason: "林场工人违规操作引燃汽油、多个林场几乎同时起火",
        active: "严禁野外违规用火、加强巡护、完善森林防火条例",
        x: 124.5,
        y: 52.9
    },
    {
        name: "1998年长江松花江特大洪水",
        reason: "全流域强降雨、长江干堤险情频发、九江决口",
        active: "退田还湖、堤防加固、长江防洪体系建设",
        x: 116,
        y: 29.71
    },
    {
        name: "2008年南方低温雨雪冰冻灾害",
        reason: "连续四轮低温雨雪冰冻、输电线路覆冰大面积倒塔断线",
        active: "电网防覆冰设计、融冰技术、电煤储备与应急预案",
        x: 106.63,
        y: 26.65
    },
    {
        name: "2008年汶川8.0级特大地震",
        reason: "8.0级强震、龙门山断裂带错动、滑坡与堰塞湖并发",
        active: "建筑抗震设防、地质灾害排查、对口支援与灾后重建",
        x: 103.4,
        y: 31
    },
    {
        name: "2010年青海玉树7.1级地震",
        reason: "7.1级震中紧邻县城、土木砖木结构房屋大量倒塌",
        active: "高原民居抗震加固、高原病防治、搜救装备前置",
        x: 97,
        y: 33
    },
    {
        name: "2010年舟曲特大山洪泥石流",
        reason: "40多分钟降雨近97毫米、多条沟系同时暴发泥石流",
        active: "沟域治理、监测预警、避开沟口选址、疏散演练",
        x: 104.37,
        y: 33.79
    },
    {
        name: "2020年西昌泸山3·30森林火灾",
        reason: "连续20天无雨湿度5-10%、7-8级大风、电力线路放电引燃杂草",
        active: "电力线路巡检、火险气象预警、扑火安全防护",
        x: 102.3,
        y: 27.88
    },
    {
        name: "2021年郑州7·20特大暴雨",
        reason: "小时雨强破中国大陆观测纪录、城市内涝与地铁隧道严重伤亡",
        active: "城市排水提标、地下空间防洪、地铁防洪标准修订",
        x: 113.62,
        y: 34.75
    },
    {
        name: "2022年缙云山8·21山火",
        reason: "有气象记录以来最高温44.6℃、山路陡峭车辆难行",
        active: "高温火险预警、以火攻火战术、群众力量有序组织",
        x: 106.38,
        y: 29.83
    },
    {
        name: "2023年京津冀极端强降雨与洪涝",
        reason: "台风杜苏芮残余环流北上、地形抬升与副高阻挡形成持续强降水",
        active: "蓄滞洪区启用、山洪预警、道路桥梁加固",
        x: 116.1,
        y: 39.94
    },
    {
        name: "2024年超强台风摩羯登陆海南",
        reason: "有气象记录以来秋季登陆我国最强台风、大量树木倒伏与设施受损",
        active: "台风预警、人员转移、防风加固、电力通信抢修",
        x: 110.8,
        y: 19.6
    },
    {
        name: "2024年郴州衡阳暴雨洪涝与地质灾害",
        reason: "台风格美残余环流带来极端强降雨、山洪滑坡泥石流形成孤岛",
        active: "山区地质灾害监测、孤岛通信保障、徒步救援预案",
        x: 113.2,
        y: 25.6
    },
    {
        name: "2025年日喀则定日6.8级地震",
        reason: "高原高寒地区强震、震中周边土木结构房屋倒塌",
        active: "高原民居抗震加固、搜救氧疗保障、转移安置",
        x: 87.5,
        y: 28.4
    },
    {
        name: "2025年北京河北严重暴雨洪涝",
        reason: "华北特强降雨、海河流域区域性大洪水、局地最大降水超300毫米",
        active: "流域防洪调度、山洪预警、村镇失联应急通信",
        x: 117.12,
        y: 40.38
    },
    {
        name: "2026年台风美莎克广西持续特大暴雨",
        reason: "台风移速缓慢陆上维持时间长、水库溃坝城镇内涝与滑坡",
        active: "水库调度、城市排涝、河流超警防守、游客提前撤离",
        x: 108.37,
        y: 22.82
    },
    {
        name: "2026年台风巴威北上与华北东北极端暴雨",
        reason: "台风远距离水汽输送与冷空气结合、多地同时发布高级别预警",
        active: "跨区域联防、多部门预警协同、编号洪水应对",
        x: 118.35,
        y: 34.36
    },
    {
        name: "2026年浙江玉环坎门50天三连登",
        reason: "三个远洋台风50天内先后登陆同一街道、第三个撞上天文大潮",
        active: "台风重复登陆地防淹防渗、风暴潮防御、连续受灾恢复预案",
        x: 121.28,
        y: 28.1
    },
    {
        name: "2026年西藏那曲巴青7.0级地震",
        reason: "7.0级浅源地震震源深度10公里、海拔约4864米、土坯房成片垮塌",
        active: "牧区民居抗震加固、高寒搜救、转场帐篷避险",
        x: 94.07,
        y: 31.93
    }
    ];

    base.addTo(map);
    labels.addTo(map);
    const disasterMarkers = [];
    function fu() {
    for (let i = 0; i < disasters.length; i++) {
    const marker = L.marker([disasters[i].y, disasters[i].x])
    .addTo(map)
    .bindPopup(
    '<h3>' + disasters[i].name + '</h3>' +
    '<strong>成因：</strong>' + disasters[i].reason + '<br>' +
    '<strong>措施：</strong>' + disasters[i].active
    );
    disasterMarkers.push(marker);
}
}
    fu()

    base.on('tileload', function () {
    const notice = document.getElementById('notice');
    if (notice) {
    notice.style.display = 'none';
}
});
    //改变地图大小
    // 左下角拖拽调整地图大小
    (function () {
    const mapEl = document.getElementById('map');
    const handle = document.getElementById('map-resize');
    let dragging = false;
    let startX, startY, startW, startH;

    handle.addEventListener('mousedown', function (e) {
    e.preventDefault();
    e.stopPropagation();
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startW = mapEl.offsetWidth;
    startH = mapEl.offsetHeight;
    document.body.style.userSelect = 'none';
});

    window.addEventListener('mousemove', function (e) {
    if (!dragging) return;

    const w = Math.max(240, Math.min(window.innerWidth, startW + (startX - e.clientX)));
    const h = Math.max(200, Math.min(window.innerHeight, startH + (e.clientY - startY)));
    mapEl.style.width = w + 'px';
    mapEl.style.height = h + 'px';
    map.invalidateSize();

});
    window.addEventListener('mouseup', function () {
    document.body.style.userSelect = '';
    map.invalidateSize();
    dragging = false;
});

})();

    //回到顶部
    const returnTop = document.getElementById("return-top")
    function updatereturnTop() {
    returnTop.classList.toggle("return-top-active", window.scrollY > 320);
}
    window.addEventListener("scroll", updatereturnTop)
    returnTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
})

    const shell = document.getElementById("shell");
    //报错准备
    if (!shell) {
    throw new Error("找不到 id 为 shell 的时间轴容器。");
}
    //储存
    const items = Array.from(shell.querySelectorAll(".item"));
    if (items.length === 0) {
    throw new Error("时间轴容器中没有 .item 条目。");
}
    const activeClass = "item--active";

    const thingtimePanel = document.getElementById("thingtime");
    const thingtimeList = document.querySelector("#thingtime ul");
    const knobView = document.getElementById("knob-view");
    const knobDate = document.getElementById("knob-date");
    const knobType = document.getElementById("knob-type");
    const knobPeekPrev = document.getElementById("knob-peek-prev");
    const knobPeekNext = document.getElementById("knob-peek-next");
    let currentIndex = 0;
    let jumpUntil = 0;

    function labelOf(item, index) {
    return (
    item.dataset.site ||
    item.querySelector(".content-title")?.textContent.trim() ||
    `第 ${index + 1} 个事件`
    );
}
    function splitLabel(text) {
    const parts = text.trim().split(/\s+/);
    const date = parts.shift() || text;
    return { date: date, type: parts.join(" ") };
}

    function shortLabel(index) {
    const normalized = (index + items.length) % items.length;
    const parts = splitLabel(labelOf(items[normalized], normalized));
    return `${parts.date} ${parts.type}`;
}
    const thingtimeItems = items.map((item, index) => {
    const li = document.createElement("li");
    li.textContent = labelOf(item, index);
    thingtimeList.appendChild(li);
    return li;
});

    function updateKnob(index) {
    const parts = splitLabel(labelOf(items[index], index));
    knobDate.textContent = parts.date;
    knobType.textContent = parts.type;
    knobPeekPrev.textContent = shortLabel(index - 1);
    knobPeekNext.textContent = shortLabel(index + 1);
}

    function goToIndex(index) {
    const normalized = (index + items.length) % items.length;
    const targetTop =
    items[normalized].getBoundingClientRect().top +
    window.scrollY -
    window.innerHeight * 0.18;
    currentIndex = normalized;
    jumpUntil = Date.now() + 500;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    updateKnob(normalized);
}

    function setBackground(item) {
    const image = item.querySelector(".img");
    if (!image) {
    throw new Error("时间轴条目中缺少 .img 图片元素。");
}
    const imageSource = image.getAttribute("src");
    if (!imageSource) {
    throw new Error("时间轴图片缺少 src 路径。");
}
    shell.style.backgroundImage = `url("${imageSource}")`;
}
    function activateItem(activeItem) {
    items.forEach((item) => {
        item.classList.remove(activeClass);
    });
    activeItem.classList.add(activeClass);

    // 让左侧事件列表与旋钮都和当前 item 保持同步
    const activeIndex = items.indexOf(activeItem);
    if (Date.now() >= jumpUntil) {
    currentIndex = activeIndex;
    updateKnob(activeIndex);
}
    thingtimeItems.forEach((li, index) => {
    li.classList.toggle("thingtime-item-active", index === activeIndex);
});
}
    let focusedDisasterIndex = -1;
    function focusDisaster(index) {
    if (focusedDisasterIndex === index) return;
    const target = disasters[index];
    map.flyTo([target.y, target.x], 8);
    const marker = disasterMarkers[index];
    if (!marker.isPopupOpen()) {
    marker.openPopup();
}
    focusedDisasterIndex = index;
}
    activateItem(items[0]);
    setBackground(items[0]);

    thingtimeList.addEventListener("click", function (e) {
    const targetLi = e.target.closest("li");//获取点击对象
    const index = thingtimeItems.indexOf(targetLi);//获取点击对象的序号
    if (index >= 0) {
    goToIndex(index);
}
});
    // const arrow = document.querySelector("#arrow");
    const thingtimeContent = document.querySelector("#thingtime-content");
    // arrow.addEventListener("click", function () {
    //     thingtimeContent.classList.toggle("thingtime-content-hidden");
    //     if (thingtimeContent.classList.contains("thingtime-content-hidden")) {
    //         arrow.innerHTML = "◀"
    //     }
    //     else {
    //         arrow.innerHTML = "▶"
    //     }

    // });
    const button = document.querySelector("#button");
    let i = 0;

    function applyMode(mode) {
    if (mode === 0) {
    button.textContent = "列表";
    thingtimeContent.classList.remove("thingtime-content-hidden");
    thingtimeList.style.display = "";
    knobView.classList.remove("knob-view-active");
    thingtimePanel.classList.remove("thingtime-compact");
} else if (mode === 1) {
    button.textContent = "隐藏";
    thingtimeContent.classList.add("thingtime-content-hidden");
    thingtimeList.style.display = "";
    knobView.classList.remove("knob-view-active");
    thingtimePanel.classList.remove("thingtime-compact");
} else if (mode === 2) {
    button.textContent = "旋钮";
    thingtimeContent.classList.remove("thingtime-content-hidden");
    thingtimeList.style.display = "none";
    knobView.classList.add("knob-view-active");
    thingtimePanel.classList.add("thingtime-compact");
    updateKnob(currentIndex);
}
}

    button.addEventListener("click", function () {
    i++;
    applyMode(i % 3);
});

    let lastWheel = -Infinity;

    thingtimePanel.addEventListener("wheel", function (event) {
    if (i % 3 !== 2) return;
    event.preventDefault();
    const now = Date.now();
    if (now - lastWheel < 90) return;
    lastWheel = now;
    goToIndex(currentIndex + (event.deltaY > 0 ? 1 : -1));
}, { passive: false });

    applyMode(i % 3);

    // 更换背景图
    function updateTimeline() {
    // 滚动距离。
    const scrollPosition = window.scrollY;
    items.forEach((item, index) => {
    const itemRect = item.getBoundingClientRect();

    // 页面坐标
    const min = itemRect.top + scrollPosition - window.innerHeight * 0.2;

    //获取信息
    const itemStyle = window.getComputedStyle(item);
    const contentHeight =
    itemRect.height -
    parseFloat(itemStyle.paddingTop) -
    parseFloat(itemStyle.paddingBottom);
    const max = min + contentHeight;
    // 倒数二
    if (
    index === items.length - 2 &&
    scrollPosition > min + contentHeight / 2
    ) {
    // 最后一张图
    activateItem(items[items.length - 1]);
    setBackground(items[items.length - 1]);
    focusDisaster(items.length - 1);
}
    //换图片
    else if (scrollPosition <= max && scrollPosition >= min) {
    activateItem(item);
    setBackground(item);
    focusDisaster(index);
}
});
}
    //获取时间轴信息


    // 更新时间
    window.addEventListener("scroll", updateTimeline);