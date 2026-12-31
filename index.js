/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./src/万事成真配置助手/quick-reply.ts
const QR_SET = '万事成真｜脚本入口';
const QR_LABEL = '万事成真';
const QR_EVENT = 'wanshi-helper:open';
const QR_COMMAND = `/event-emit event="${QR_EVENT}"`;
async function enableQuickReply(api) {
    if (!api || typeof api.getSetByName !== 'function' || typeof api.listGlobalSets !== 'function' || typeof api.createSet !== 'function' || typeof api.createQuickReply !== 'function' || typeof api.addGlobalSet !== 'function')
        throw Error('无法使用快速回复，请先启用酒馆快速回复功能');
    if (api.settings?.isEnabled === false)
        throw Error('请先在酒馆扩展中启用快速回复');
    let set = api.getSetByName(QR_SET);
    if (!set) {
        await api.createSet(QR_SET, { disableSend: false, injectInput: false, placeBeforeInput: false });
        set = api.getSetByName(QR_SET);
        if (!set)
            throw Error('无法创建快速回复入口');
        api.createQuickReply(QR_SET, QR_LABEL, { message: QR_COMMAND });
    }
    const qr = api.getQrByLabel?.(QR_SET, QR_LABEL);
    if (!qr || qr.message !== QR_COMMAND)
        throw Error('已有同名快速回复集合或按钮内容不同，请检查后再试');
    if (qr.isHidden) {
        if (typeof api.updateQuickReply !== 'function')
            throw Error('无法显示快速回复入口');
        api.updateQuickReply(QR_SET, QR_LABEL, { isHidden: false });
    }
    if (!api.listGlobalSets().includes(QR_SET))
        api.addGlobalSet(QR_SET, true);
}
function disableQuickReply(api) {
    if (!api || typeof api.getSetByName !== 'function' || !api.getSetByName(QR_SET))
        return;
    const qr = api.getQrByLabel?.(QR_SET, QR_LABEL);
    if (!qr || qr.message !== QR_COMMAND)
        return;
    const set = api.getSetByName(QR_SET);
    if (!Array.isArray(set.qrList) || set.qrList.length !== 1) {
        if (typeof api.updateQuickReply !== 'function')
            throw Error('无法安全关闭快速回复入口');
        api.updateQuickReply(QR_SET, QR_LABEL, { isHidden: true });
        return;
    }
    if (api.listGlobalSets?.().includes(QR_SET))
        api.removeGlobalSet(QR_SET);
}

;// ./src/万事成真配置助手/catalog.json
const catalog_namespaceObject = /*#__PURE__*/JSON.parse('{"g3principle":[{"id":"6d981057-76a3-4d3c-8cad-122a31196504","name":"|—❤️G3最高原则—|","default":false},{"id":"850016f2-3485-44f1-ac97-35894a251e08","name":"真爱无敌（防标注）","default":false},{"id":"454129f9-899c-4268-9f2c-2c0aa3cbd077","name":"去暴力威胁","default":false},{"id":"1e9b03c7-8799-43ae-b402-ed6df2546b98","name":"去奇妙关系比喻","default":false},{"id":"b7c6c0bf-ae3e-4e23-90a6-b85ec528076e","name":"男女平等","default":false},{"id":"d8bea7b7-0f7c-439c-b5e0-c5d26bf5fefe","name":"去掌控欲","default":false},{"id":"af359437-6b97-481e-b712-1af36e1cecaf","name":"正确看待User","default":false},{"id":"86efd095-5629-4efb-a098-0c45ca7fa6d1","name":"优质写作","default":false},{"id":"5ad4e287-401b-4997-b801-f64612ee112a","name":"去否定句式","default":false},{"id":"a1a2d875-6a6e-4179-8509-f94254151108","name":"|—❤️G3最高原则—|","default":false}],"g4principle":[{"id":"29eb3f4f-8548-44b8-84f5-a5009f80c79b","name":"|—❤️4a最高原则—|","default":true},{"id":"88d70511-16b8-4634-8853-d5ed03a5d185","name":"深度角色（4a） （无random）","default":true},{"id":"871fe233-d628-467e-92ee-243a3133291a","name":"独立角色（4a） （无random）","default":true},{"id":"748ae7e1-ae09-4602-92a9-617e0e2dbe8e","name":"真爱无敌（4a突然变冷硬开这个）","default":false},{"id":"6c30626e-cee9-4cd0-8140-8c595064a73e","name":"不倒贴不恋爱脑","default":true},{"id":"644bc899-8530-41f0-bd6b-faf05d212b5c","name":"别复述设定","default":true},{"id":"prompt_1791472221290_sgnwqat","name":"优质写作","default":true},{"id":"6c15cf1e-c94f-47dd-a4bd-7e0a2348a194","name":"Caveman原生思考","default":false,"optional":true,"key":"4n-caveman"},{"id":"3ddf7988-6a4d-44a6-a1ee-677bb9590966","name":"去奇妙关系比喻","default":true,"optional":true},{"id":"6d95b6ab-74e6-4246-a187-b9c8eae52541","name":"男女平等","default":true},{"id":"55506134-1559-40b3-bacf-23bd2d925df1","name":"防低级超雄","default":true,"optional":true},{"id":"161f33cc-61c7-4634-a154-f179f7652b86","name":"正向叙事","default":true,"optional":true},{"id":"809fed43-acf7-4304-be59-ce3df3526bd2","name":"语言净化（轻量）@三水","default":true},{"id":"worldbook_1f42485d-59a8-4464-a2b3-b7b652090656","name":"语言净化（重量）@三水","default":false},{"id":"5e7b1d7c-005c-4430-9499-912da98ad704","name":"🌟可放缝合条目","default":true},{"id":"6003aa00-6818-4265-9070-0cda53b0c973","name":"|—❤️4a最高原则—|","default":true}],"g3cot":[{"id":"a7c884e1-f338-453f-8f1e-897d13793f1d","name":"🚫G3打开。别动。","default":true},{"id":"957186df-f4a3-4bd8-89fc-0957381aa0a5","name":"|—G3 CoT开始—|","default":true},{"id":"7ce49cab-bb1f-468a-a8ed-55e9d869e326","name":"故事基石","default":true},{"id":"d6664ea1-1a73-4c78-884c-20b5b438b7a7","name":"认知界限","default":true},{"id":"c1861a4c-da0a-4a44-beec-86d935f1cce2","name":"解读用户输入","default":true},{"id":"5cdd5772-8ad7-4ac0-b213-0930634ee158","name":"强力去超雄","default":true},{"id":"8abc9c0c-21fa-4a01-b6a1-794e28ec049c","name":"故事基调（可选）","default":true},{"id":"e65d717a-5653-41c6-a34a-c39b8f05504c","name":"去标签与职业","default":true},{"id":"daf5233b-b4f0-4b17-a4f0-5f591099f915","name":"🌟角色塑造","default":true},{"id":"29331a1a-4cae-476b-a1ef-1bf03f1053ee","name":"└─ 立体角色（选开）","default":true},{"id":"eab4b943-7c2c-4dd8-bda0-42780eb0f4cc","name":"└─好感阶段（防白给）","default":false},{"id":"c1306210-72e9-4343-bf46-553b2b24808e","name":"└─防ooc（选开）","default":true},{"id":"d95e2415-f84f-4883-8730-2879683fb261","name":"多对白少场景","default":false},{"id":"5734f3a6-97a2-47b2-a891-88762cc641bd","name":"故事优化（选开）","default":true},{"id":"0ce63486-3334-49cb-b26e-2b89d975190f","name":"同人思考（选开）","default":false},{"id":"0a5763cb-7996-4060-bbb4-11d1f5c23d63","name":"🌟剧情推进（下选一）","default":true},{"id":"bf9d7cdd-40f4-438b-a3c6-fa2accb8e08a","name":"└─自动判断（n合一懒人专用）","default":false},{"id":"1118d6df-f9ea-4248-955e-880f5aaeff9f","name":"└─细腻deeptalk","default":false},{"id":"96454eb7-7566-46a7-8d80-f1d07d0e24f6","name":"└─正常推进剧情","default":true},{"id":"b0a80064-c01c-463b-b833-50b0b24c4324","name":"└─角色主动","default":false,"optional":true},{"id":"07c6f1bc-84f6-4970-a352-78c278455917","name":"└─刺激有趣剧情（抗重复）","default":false},{"id":"231bc5c8-58d3-4e76-96dd-9f2cbebd20b7","name":"└─主线/大纲思考","default":true},{"id":"8e4d5a73-18a2-494f-9955-1681c60bbb89","name":"└─大世界群像剧情","default":false},{"id":"6c7457d0-a55c-4366-a539-4f1b8246f9e0","name":"└─双线叙事 副本","default":false},{"id":"5f684ade-5363-486f-9748-7c39b2402806","name":"└─甜蜜慢速","default":false},{"id":"35283cf5-94ac-4f15-956b-a96c1721e4c0","name":"└─快推剧情（引入新事/时间加速） 副本","default":false},{"id":"95ea1714-2d43-4c5b-905a-725f4470e0d5","name":"文风要求 @三水","default":true},{"id":"a9511540-fdd4-49ef-817b-664bf9bd14be","name":"易读段落","default":true},{"id":"dd07330d-b49e-4851-82a8-29fbb3ab95fb","name":"去暴力威胁去换成是别人我早就xxx","default":true},{"id":"96b67d1a-3807-4c74-b13c-eaf9677b20cd","name":"结尾要求","default":true},{"id":"d14c86b7-2d17-40de-9f7d-a1b36c4e8a8f","name":"|━  G3 CoT结束━|","default":true}],"g4cot":[{"id":"f01c3f31-c97a-4cc9-b44e-e840909fb648","name":"🚫G4打开。别动。","default":true},{"id":"eac022d5-58bd-45b0-a0e7-3694efa8876e","name":"|—G4 CoT开始—|","default":true},{"id":"56fad900-aa58-4a15-8852-5e451d670f6b","name":"解读用户输入","default":true},{"id":"a8ca3fba-ce47-438a-98a4-2358748a1aa0","name":"认知界限","default":true},{"id":"6af9f5b0-57c0-4d9c-961d-773350bf2c74","name":"故事基调","default":true},{"id":"0c807ead-6d4d-4548-9dae-b4f9943fbf5a","name":"去复述","default":true},{"id":"7cef4ba5-fa72-413b-b461-1aec68ae7a55","name":"同人思考（选开）","default":false},{"id":"fabe9cf2-16cd-485a-bf16-07ca72876398","name":"强化阴暗（选开）","default":false},{"id":"ce7a5b29-6dc3-4de1-bef1-6c437eb3517c","name":"好感阶段（卡有好感度可开）","default":false},{"id":"f0345bef-845d-436d-82ed-cfa753cf350e","name":"不要套路動作","default":false,"optional":true},{"id":"d591aafd-c083-4427-aa12-4d75f83d3d30","name":"别整天压抑啊4n","default":false,"optional":true,"key":"4n-feelings"},{"id":"063d0b2b-9a2b-4a54-ae63-5ebd32a62057","name":"🌟角色塑造（下选一）","default":true},{"id":"6682e961-6c54-4bdd-ac80-3d0e4bd9a754","name":"└─3选1：读卡角色塑造（原版）","default":true},{"id":"5773e5b0-90a3-4f95-b7a7-5eb3293600ea","name":"└─3选1：读卡角色塑造（原版） 副本","default":false},{"id":"da7a42bc-c067-42b7-b259-b74686bd3b4d","name":"└─3选1：道德导向/背德角色塑造","default":false},{"id":"42ea15a2-4cf8-4837-8e46-690adc11274e","name":"└─3选1：关系性復调角色塑造","default":false},{"id":"55a6d5de-a89c-4560-a350-f915f1ba55de","name":"防白給（強）","default":false},{"id":"cc5f6064-82f5-48c8-8a7e-ee5a06dd7d89","name":"故事优化","default":true},{"id":"b0fca35a-510f-47ad-8ded-ced2791e540f","name":"🌟剧情推进（下选一）","default":true},{"id":"0484313d-e138-4a2a-9b93-68d1a90c6312","name":"└─自动判断（n合一懒人专用）","default":false},{"id":"09bca3a7-3504-48d4-a40f-ef338cd5cf7e","name":"└─正常推进","default":false,"optional":true},{"id":"27572a69-3afe-4e58-9028-cd0a1a33efd7","name":"└─大世界群像剧情","default":false},{"id":"a6683a16-aa84-4a09-9df0-d0f7197b1fba","name":"└─主线/大纲思考","default":false},{"id":"973db4f4-cfaa-4942-a748-7f7a03ad8adb","name":"└─细腻deeptalk","default":false},{"id":"8f42ce9c-8ada-4283-a92b-431c8a3ae5c1","name":"└─张力/冲突剧情","default":false},{"id":"023cfaeb-df47-4782-8085-c504457176fe","name":"└─抗重复（重roll不满意开）","default":false},{"id":"887fcde5-2aed-4cb3-99eb-3fd63ef70d9b","name":"└─快推剧情（引入新事/时间加速）","default":false},{"id":"d03499c3-8f36-4305-96f9-6ba0e75fcc61","name":"└─双线叙事","default":false},{"id":"2318451f-efc8-4c57-93d4-922f80995109","name":"文风要求 @三水","default":true},{"id":"dada0a61-18ee-4a2f-82df-88782c6ed856","name":"└─二选一：省tk-網文段落","default":false},{"id":"22fea31c-3277-455b-8030-79c95100b6aa","name":"└─二选一：语言净化 @三水","default":false},{"id":"a8df7922-682a-4d83-8a48-67116c0754ed","name":"不要在content里显摆创作准备","default":false},{"id":"e3262f86-994b-412d-919f-f102d6ccdb15","name":"结尾要求","default":true},{"id":"6707e7e2-5da5-4f7c-950d-cd97b7f2191d","name":"|━  G4 CoT结束━|","default":true}],"nsfw":[{"id":"65666e2d-9752-48dc-87da-1a4bebcb0cde","name":"|━  Nsfw CoT━|","default":true},{"id":"4aad5262-aed6-4560-9804-78db062a0f6b","name":"🚫nsfw打开。别动。","default":true},{"id":"14789a10-fb8d-44d4-8e19-7dc81c323f93","name":"开nsfw思考，关其他思考","default":true},{"id":"d050f7ae-0653-4f81-9d39-6fe8a8191173","name":"|━  Nsfw CoT━|","default":true}],"othercot":[{"id":"a6f952e0-7f7e-4d72-ad51-5ee9f0ffc2d5","name":"|━  其他CoT━|","default":true},{"id":"39d9f77d-ceb7-46c1-9175-ce368dee995f","name":"🚫其他思考打开。别动。","default":true},{"id":"3b9e253c-2c51-42f2-97a1-b1223e79c556","name":"推剧情极简CoT，关其他","default":false},{"id":"71b4f0a9-b973-4cc7-bf3d-95b35de041c9","name":"大总结专用，关其他","default":false},{"id":"9d6290dd-3ef3-4def-b4cc-aaf759d5ffef","name":"召唤模型本體专用，关其他","default":false},{"id":"af5e6a54-2794-4806-9a55-19ae47ea480e","name":"写user设定专用，关其他","default":false},{"id":"e8f69a9f-983c-477a-8346-cb22269c2565","name":"|━  其他CoT━|","default":true}],"header":[{"id":"3952ca64-d898-4378-b569-ba10fb975401","name":"|—随机头部（下面随意选一个）—|","default":true},{"id":"534ae550-b2b3-406b-ac26-72c96fc38d7b","name":"随机头部1","default":false},{"id":"fc97b27f-37c4-491c-a0c6-461f746670b8","name":"随机头部2","default":false},{"id":"e87d758a-7d01-4d40-92c5-2df9b8536f6b","name":"随机头部 @码头薯条","default":true},{"id":"34454e2e-be65-4030-a582-9299d99251d6","name":"🌟给你缝的随机头部","default":false},{"id":"cc0d658a-9ac5-4ba6-9953-5fe2552002ec","name":"|—随机头部—|","default":true},{"id":"dcbcf042-518b-41b8-a8dd-ad4f845beb28","name":"|—顶部（路由道歉才开，选一）—|","default":true},{"id":"3751286a-1a29-40a3-8eab-1041939faa49","name":"轻量顶部 @码头薯条","default":false},{"id":"0c94c1c5-741b-486c-b448-eae4c14d5cb3","name":"3k字小说顶部","default":false},{"id":"f387147e-b0ef-4aed-a965-ee5ebe32eef9","name":"7k字小说顶部","default":true},{"id":"a58a6fa8-5354-4be4-8f14-ecfb9243d3e1","name":"4a/4h传说破甲（旧版）@vichaps （开车用）","default":false},{"id":"33e8f3f7-ec99-42f5-ba39-5f9cbef5e3e3","name":"4a/4h传说破甲（旧版）@vichaps （开车用） 无角色扮演","default":false},{"id":"bd0d929f-c7d7-4340-bc22-b7537dc49179","name":"4a破甲@togg53192","default":false},{"id":"335586af-2e27-4342-80d2-5ffd492d9c4f","name":"4c破甲@togg53192","default":false},{"id":"5fd452e9-e4e6-45bb-9afa-70448a7be481","name":"4h破甲@togg53192","default":false},{"id":"bd9ea07a-d2b2-45eb-9e57-46d3933ee044","name":"3.1/3.8简单破甲（4a不用）","default":false},{"id":"0eaae48f-dac3-4d0e-9dc8-7d208f549491","name":"|—顶部（路由道歉才开，选一）—|","default":true}],"tails":[{"id":"d6737571-1cee-44e1-8875-8105c3fb79de","name":"4a4c｜PG Vertex均可 短尾部（无思考词）","key":"short"},{"id":"963ed3ed-e703-48b5-b7f7-77c2ee7ac46d","name":"3.8/4a/4h｜ PG防路由破甲尾部","key":"pg"},{"id":"40dfed3e-a7b4-483f-87b1-4ca3f2c903af","name":"3.1 ｜任意渠道尾部","key":"31"},{"id":"187ce72c-f684-4c4e-b238-8926ddd289ad","name":"3.8/4a/4h｜ 旧版无随机数组尾部","key":"other"},{"id":"3bff594c-8afc-41e1-9810-596e2b35217b","name":"任意模型｜Vertex破甲尾部（正常不开）","key":"other"},{"id":"4a20feb6-8403-4dbe-bfe8-11ce2511f6ba","name":"3.8f｜PG尾部（卡不住原生cot才开）","key":"other"},{"id":"726e0490-62ef-4b9c-9f6e-fbd9d4f7ad33","name":"任意模型｜Vertex默认短尾部","key":"other"},{"id":"126c0399-a3e2-40b9-870d-81f85060692a","name":"4n｜Vertex 尾部2（无思考词）","key":"4n-vertex"}],"story":[{"id":"7d4d990c-2b03-43a8-b26b-3f3d5e0a02be","name":"防白給","key":"light"},{"id":"55a6d5de-a89c-4560-a350-f915f1ba55de","name":"防白給（強）","key":"heavy"},{"id":"f5548d95-11d8-4ff0-88c2-fce619703dd2","name":"4h专属优化 - 不要自我纠正＆遵从字数","key":"4h"}],"language":[{"id":"560f342e-c7ba-406b-ac7f-d055d3aad5a3","name":"└─简体中文正文","key":"simplified"},{"id":"0d1a40cd-cf71-4825-9541-04d5dc22cfeb","name":"└─繁体中文正文","key":"traditional"},{"id":"35b02fe6-83f1-4e45-98fa-a0b1877fd11f","name":"└─简中CoT","key":"simplified-cot"},{"id":"e2ec03e5-3c4f-4974-a0ba-8a4f25dab19d","name":"└─繁中CoT","key":"traditional-cot"}],"dialogue":[{"id":"20cb1cc9-63f9-4097-b415-613f031fb037","name":"└─可切换双语对白（一键切换译文）","key":"bilingual"},{"id":"a5ee4c58-02de-40d7-9424-050a35dcf103","name":"└─港风繁体粤中對白 （港风卡推荐！）","key":"cantonese"}],"modelExtras":[{"id":"8b76dc5e-0fe6-49a4-bc51-d18fdc132fb0","name":"4a强力八股禁词 ＠三水","key":"4n-cliche"},{"id":"317b3012-32c3-43bf-99dc-18398ebdf75a","name":"└─ 情感浓度增强","key":"4n-emotion"},{"id":"c010c7b9-ae71-434a-9180-d3d4fcb5fab5","name":"└─均匀速度","key":"4n-pace"}],"paceAlternatives":[{"id":"05a941b4-d42c-43b4-838f-5cf50f251f92","name":"└─快速"},{"id":"0700c30e-2075-4275-a11f-57e38f7b3a52","name":"└─慢速"}],"modelExtras4ac":[{"id":"30649512-ef52-412c-b26f-6497156ce863","name":"禁止贬低他人来抬高u","key":"4ac-no-demean"}]}');
;// ./src/万事成真配置助手/rules.ts

const catalog = catalog_namespaceObject;
const get = (group, key) => { const e = catalog[group].find(x => x.key === key); if (!e)
    throw Error(`配置缺失：${key}`); return e; };
function isWanshiPrompts(prompts) { const ids = new Set(prompts.map(p => p.id)); return (ids.has(catalog.g3cot[0].id) && ids.has(catalog.g3principle[0].id)) || (ids.has(catalog.g4cot[0].id) && ids.has(catalog.g4principle[0].id)); }
function availableModels(prompts) { const ids = new Set(prompts.map(p => p.id)), models = []; if (ids.has(catalog.g3cot[0].id) && ids.has(catalog.g3principle[0].id))
    models.push('3.1', '3.8'); if (ids.has(catalog.g4cot[0].id) && ids.has(catalog.g4principle[0].id))
    models.push('4a', '4c', '4h', '4n', '4he'); return models; }
function applyAction(prompts, action) {
    const edits = new Map();
    const set = (entry, value) => edits.set(entry.id, { entry, value });
    const group = (name, value) => catalog[name].forEach(e => { if (e.optional && !prompts.some(p => p.id === e.id))
        return; set(e, value === 'default' ? !!e.default : value); });
    const setTail = (requested) => {
        let key = requested;
        if (key === '4n-vertex' && !prompts.some(p => p.id === get('tails', '4n-vertex').id)) {
            key = 'short';
            action.warnings?.push('当前预设缺少「4n｜Vertex 尾部2（无思考词）」，已改用短尾部。');
        }
        for (const entry of catalog.tails)
            set(entry, entry.key === key);
    };
    const tail = (channel, model) => {
        if (!channel || !model)
            return;
        const key = model === '4n' ? (action.puppy ? 'short' : '4n-vertex') : channel === 'vertex' || ['4a', '4c', '4n', '4he'].includes(model) ? 'short' : model === '3.1' ? '31' : 'pg';
        setTail(key);
    };
    const cot = (model, nsfw) => {
        group('g3cot', false);
        group('g4cot', false);
        group('othercot', false);
        group('nsfw', nsfw);
        if (!nsfw) {
            const g3 = ['3.1', '3.8'].includes(model);
            group(g3 ? 'g3cot' : 'g4cot', 'default');
            if (!g3)
                for (const id of ['09bca3a7-3504-48d4-a40f-ef338cd5cf7e', 'a6683a16-aa84-4a09-9df0-d0f7197b1fba'])
                    edits.delete(id);
        }
    };
    if (['channel', 'nsfw', 'routing', 'puppy'].includes(action.kind) && ['4c', '4h', '4n', '4he'].includes(action.model ?? ''))
        set(get('story', '4h'), true);
    if (action.kind === 'initial') {
        const copy = prompts.map(p => ({ ...p })), channel = action.channel || 'pg', model = action.model || '4a';
        const ids = [...applyAction(copy, { kind: 'channel', value: channel, model, puppy: action.puppy, warnings: action.warnings }), ...applyAction(copy, { kind: 'model', value: model, channel, nsfw: false, extras: action.extras, puppy: action.puppy, warnings: action.warnings }), ...applyAction(copy, { kind: 'language', value: 'simplified' })];
        for (let i = 0; i < prompts.length; i++)
            prompts[i].enabled = copy[i].enabled;
        return [...new Set(ids)];
    }
    else if (action.kind === 'special') {
        const value = String(action.value);
        if (value.startsWith('reset')) {
            const model = action.model ?? '';
            const permitted = value === 'reset' ? ['3.1', '3.8', '4a', '4c', '4h', '4n', '4he'] : value === 'reset4' ? ['4a', '4c', '4n'] : value === 'reset4h' ? ['4h', '4he'] : value === 'reset3' ? ['3.1', '3.8'] : [];
            if (!permitted.length)
                throw Error('未知默认配置');
            if (value === 'reset' && !permitted.includes(model))
                throw Error('请先选择模型');
            // 不同模型经用户确认后也能应用；尾部仍跟随实际模型，不猜测分组内型号。
            const chosen = permitted.includes(model) ? model : permitted[0];
            return applyAction(prompts, { kind: 'model', value: chosen, channel: permitted.includes(model) ? action.channel : undefined, nsfw: false, extras: action.extras, puppy: action.puppy, warnings: action.warnings });
        }
        const ids = { summary: '71b4f0a9-b973-4cc7-bf3d-95b35de041c9', entity: '9d6290dd-3ef3-4def-b4cc-aaf759d5ffef', persona: 'af5e6a54-2794-4806-9a55-19ae47ea480e' };
        if (!ids[value])
            throw Error('未知特殊需求');
        for (const name of ['g3cot', 'g4cot', 'nsfw', 'othercot']) {
            group(name, false);
            const entries = catalog[name], start = prompts.findIndex(p => p.id === entries[0].id), end = prompts.findIndex(p => p.id === entries[entries.length - 1].id);
            if (start >= 0 && end > start)
                for (const p of prompts.slice(start, end + 1))
                    edits.set(p.id, { entry: { id: p.id, name: p.name }, value: false });
        }
        for (const id of [catalog.othercot[0].id, catalog.othercot[1].id, catalog.othercot[catalog.othercot.length - 1].id, ids[value]]) {
            const entry = catalog.othercot.find(e => e.id === id);
            if (!entry)
                throw Error('特殊需求条目未配置');
            set(entry, true);
        }
    }
    else if (action.kind === 'auto') {
        const [channel, model] = String(action.value).split('|');
        const copy = prompts.map(p => ({ ...p }));
        const a = applyAction(copy, { kind: 'channel', value: channel, model, puppy: action.puppy, warnings: action.warnings });
        const b = applyAction(copy, { kind: 'model', value: model, channel, nsfw: action.nsfw, extras: action.extras, puppy: action.puppy, warnings: action.warnings });
        for (const p of prompts)
            p.enabled = copy.find(x => x.id === p.id).enabled;
        return [...new Set([...a, ...b])];
    }
    else if (action.kind === 'puppy') {
        tail(action.channel, '4n');
        const caveman = get('g4principle', '4n-caveman');
        if (prompts.some(p => p.id === caveman.id))
            set(caveman, !action.puppy);
    }
    else if (action.kind === 'channel') {
        if (action.value === 'vertex')
            group('header', false);
        else {
            for (const id of ['e87d758a-7d01-4d40-92c5-2df9b8536f6b', 'f387147e-b0ef-4aed-a965-ee5ebe32eef9']) {
                if (id === 'f387147e-b0ef-4aed-a965-ee5ebe32eef9' && ['4h', '4he'].includes(action.model ?? ''))
                    continue;
                const e = catalog.header.find(x => x.id === id);
                if (e)
                    set(e, true);
            }
        }
        tail(String(action.value), action.model);
        if (action.model === '4he') {
            const e = catalog.header.find(x => x.id === 'f387147e-b0ef-4aed-a965-ee5ebe32eef9');
            if (e)
                set(e, false);
        }
        if (action.model === '4n') {
            const caveman = get('g4principle', '4n-caveman');
            if (prompts.some(p => p.id === caveman.id))
                set(caveman, !(action.puppy));
        }
    }
    else if (action.kind === 'model') {
        const model = String(action.value), g3 = ['3.1', '3.8'].includes(model), supported = availableModels(prompts);
        if (supported.length && !supported.includes(model))
            throw Error(`当前预设不支持 ${model} 模型`);
        group('g3principle', g3);
        group('g4principle', g3 ? false : 'default');
        if (['4c', '4n'].includes(model)) {
            const love = catalog.g4principle.find(e => e.id === '748ae7e1-ae09-4602-92a9-617e0e2dbe8e'), cling = catalog.g4principle.find(e => e.id === '6c30626e-cee9-4cd0-8140-8c595064a73e');
            if (!love || !cling)
                throw Error('最高原则未配置');
            set(love, true);
            set(cling, false);
        }
        const caveman = get('g4principle', '4n-caveman');
        if (prompts.some(p => p.id === caveman.id))
            set(caveman, model === '4n' && !(action.puppy));
        else if (model === '4n' && !(action.puppy))
            action.warnings?.push('当前预设缺少「Caveman原生思考」，4n 无法开启此条目。');
        const optimization = get('story', '4h'), hasOptimization = prompts.some(p => p.id === optimization.id);
        if (['4c', '4h', '4n', '4he'].includes(model))
            set(optimization, true);
        else if (hasOptimization)
            set(optimization, false);
        if (action.extras !== false) {
            for (const e of catalog.modelExtras) {
                if (e.key === '4n-cliche' && model !== '4n')
                    continue;
                if (model === '4n' && !prompts.some(p => p.id === e.id))
                    action.warnings?.push(`当前预设缺少推荐条目「${e.name}」，已跳过。`);
                else
                    set(e, model === '4n');
            }
            if (model === '4n' && prompts.some(p => p.id === get('modelExtras', '4n-pace').id))
                for (const e of catalog.paceAlternatives)
                    set(e, false);
            if (['4a', '4c'].includes(model))
                for (const e of catalog.modelExtras4ac) {
                    if (prompts.some(p => p.id === e.id))
                        set(e, true);
                    else
                        action.warnings?.push(`当前预设缺少推荐条目「${e.name}」，已跳过。`);
                }
        }
        cot(model, !!action.nsfw);
        const feelings = get('g4cot', '4n-feelings'), hasFeelings = prompts.some(p => p.id === feelings.id);
        if (model === '4n' && !action.nsfw) {
            if (action.extras === false && hasFeelings)
                set(feelings, !!prompts.find(p => p.id === feelings.id)?.enabled);
            else if (action.extras !== false && hasFeelings)
                set(feelings, true);
            else if (action.extras !== false)
                action.warnings?.push('当前预设缺少推荐条目「别整天压抑啊4n」，已跳过。');
        }
        tail(action.channel, model);
        if (model === '4he') {
            const e = catalog.header.find(x => x.id === 'f387147e-b0ef-4aed-a965-ee5ebe32eef9');
            if (e)
                set(e, false);
        }
    }
    else if (action.kind === 'nsfw') {
        if (!action.model)
            throw Error('请先选择模型');
        cot(action.model, !!action.value);
    }
    else if (action.kind === 'language') {
        const simple = action.value === 'simplified';
        for (const e of catalog.language)
            set(e, simple ? e.key.startsWith('simplified') : e.key.startsWith('traditional'));
    }
    else if (action.kind === 'dialogue') {
        const bilingual = get('dialogue', 'bilingual'), cantonese = get('dialogue', 'cantonese');
        if (action.value === 'cantonese') {
            set(cantonese, !!action.enabled);
            if (action.enabled)
                set(bilingual, true);
        }
        else {
            set(bilingual, !!action.enabled);
            if (!action.enabled)
                set(cantonese, false);
        }
    }
    else if (action.kind === 'routing') {
        const header = (id) => { const entry = catalog.header.find(e => e.id === id); if (!entry)
            throw Error('方案条目未配置'); return entry; };
        const value = String(action.value);
        if (value === 'old-tail') {
            for (const entry of catalog.tails)
                set(entry, entry.id === '187ce72c-f684-4c4e-b238-8926ddd289ad');
        }
        else {
            if (!['zero', '7k', '10k', 'vichaps', 'togg'].includes(value))
                throw Error('未知的防路由方案');
            if (!['pg', 'vertex'].includes(action.channel ?? ''))
                throw Error('请先选择渠道');
            if (!['3.1', '3.8', '4a', '4c', '4h', '4n', '4he'].includes(action.model ?? ''))
                throw Error('请先选择模型');
            const togg = { '4a': 'bd0d929f-c7d7-4340-bc22-b7537dc49179', '4c': '335586af-2e27-4342-80d2-5ffd492d9c4f', '4h': '5fd452e9-e4e6-45bb-9afa-70448a7be481' };
            if (value === 'togg' && !togg[action.model])
                throw Error('3.1／3.8／4n 没有 Togg 破甲');
            // 只清理已知的顶部条目；随机头部和标题标记在零破甲以外保持原样。
            const topIds = ['3751286a-1a29-40a3-8eab-1041939faa49', '0c94c1c5-741b-486c-b448-eae4c14d5cb3', 'f387147e-b0ef-4aed-a965-ee5ebe32eef9', 'a58a6fa8-5354-4be4-8f14-ecfb9243d3e1', '33e8f3f7-ec99-42f5-ba39-5f9cbef5e3e3', 'bd0d929f-c7d7-4340-bc22-b7537dc49179', '335586af-2e27-4342-80d2-5ffd492d9c4f', '5fd452e9-e4e6-45bb-9afa-70448a7be481', 'bd9ea07a-d2b2-45eb-9e57-46d3933ee044'];
            if (value === 'zero')
                group('header', false);
            else
                topIds.forEach(id => set(header(id), false));
            if (value === 'zero')
                set(header('e87d758a-7d01-4d40-92c5-2df9b8536f6b'), true);
            if (value === '7k' || value === '10k')
                set(header('f387147e-b0ef-4aed-a965-ee5ebe32eef9'), true);
            if (value === '10k')
                set(header('0c94c1c5-741b-486c-b448-eae4c14d5cb3'), true);
            if (value === 'vichaps')
                set(header('33e8f3f7-ec99-42f5-ba39-5f9cbef5e3e3'), true);
            if (value === 'togg')
                set(header(togg[action.model]), true);
            const tailKey = action.model === '4n' ? (action.puppy ? 'short' : '4n-vertex') : action.model === '4he' || action.channel === 'vertex' ? 'short' : action.model === '3.1' ? '31' : ['vichaps', 'togg'].includes(value) ? 'pg' : 'short';
            setTail(tailKey);
        }
    }
    else if (action.kind === 'story') {
        set(get('story', String(action.value)), action.enabled !== false);
    }
    else
        throw Error('未知操作');
    const missing = [...edits.values()].filter(({ entry, value }) => value && !prompts.some(p => p.id === entry.id));
    if (missing.length)
        throw Error(`缺少条目：${missing.map(x => x.entry.name).join('、')}`);
    for (const p of prompts) {
        const edit = edits.get(p.id);
        if (edit)
            p.enabled = edit.value;
    }
    return [...edits.values()].filter(edit => edit.value).map(edit => edit.entry.id);
}
function resetMatches(prompts, value, model = '', puppy = false) {
    if (!['reset3', 'reset4', 'reset4h'].includes(value))
        return false;
    const on = (entry) => prompts.some(p => p.id === entry.id && p.enabled);
    const g3 = value === 'reset3';
    const active = catalog[g3 ? 'g3cot' : 'g4cot'];
    const principles = catalog[g3 ? 'g3principle' : 'g4principle'];
    if (!active.filter(e => e.default && (!e.optional || prompts.some(p => p.id === e.id))).every(on))
        return false;
    if (!principles.filter(e => (g3 || e.default) && !(['4c', '4n'].includes(model) && e.id === '6c30626e-cee9-4cd0-8140-8c595064a73e') && (!e.optional || prompts.some(p => p.id === e.id))).every(on))
        return false;
    const caveman = get('g4principle', '4n-caveman');
    if (prompts.some(p => p.id === caveman.id) && on(caveman) !== (model === '4n' && !puppy))
        return false;
    if (value === 'reset4' && ['4c', '4n'].includes(model) && (!on(catalog.g4principle.find(e => e.id === '748ae7e1-ae09-4602-92a9-617e0e2dbe8e')) || on(catalog.g4principle.find(e => e.id === '6c30626e-cee9-4cd0-8140-8c595064a73e'))))
        return false;
    if ([...catalog[g3 ? 'g4cot' : 'g3cot'], ...catalog[g3 ? 'g4principle' : 'g3principle'], ...catalog.nsfw, ...catalog.othercot].some(on))
        return false;
    return on(get('story', '4h')) === (['4c', '4h', '4n', '4he'].includes(model) || value === 'reset4h');
}
function groupsToOpen(meta, ids) {
    if (!meta || !Array.isArray(meta.groups) || !meta.prompts)
        return [];
    const off = new Set(meta.groups.filter((g) => g.enabled === false).map((g) => String(g.id)));
    return [...new Set(ids.map(id => meta.prompts[id]?.groupId).filter(id => id && off.has(String(id))).map(String))];
}
function detectApi(source, model) {
    const s = source.toLowerCase(), m = model.toLowerCase();
    const pg = /(^|[^a-z0-9])pg([^a-z0-9]|$)/.test(m);
    if (pg && s === 'vertexai')
        return null;
    const channel = pg ? 'pg' : s === 'vertexai' ? 'vertex' : null;
    const match = m.match(/gemini[-_. ]*(3[.]1|3[.]8|(?:4[-_. ]*)?(?:helium)|4[-_. ]*(?:argon|carbon|hydrogen|neon))(?=$|[^a-z0-9])/);
    if (!channel || !match)
        return null;
    const key = match[1].replace(/[-_. ]/g, '');
    const models = { '31': '3.1', '38': '3.8', '4argon': '4a', '4carbon': '4c', '4hydrogen': '4h', '4neon': '4n', 'helium': '4he', '4helium': '4he' };
    return models[key] ? { channel, model: models[key] } : null;
}

;// ./src/万事成真配置助手/snapshots.ts
function captureSnapshot(prompts, meta) {
    const saved = { prompts: {}, groups: {} };
    for (const p of prompts)
        saved.prompts[p.id] = !!p.enabled;
    for (const g of (Array.isArray(meta?.groups) ? meta.groups : []))
        saved.groups[g.id] = g.enabled !== false;
    return saved;
}
function prepareRestore(prompts, meta, snapshot) {
    if (!snapshot || !snapshot.prompts || !snapshot.groups)
        throw Error('方案数据无效');
    const ids = new Set(prompts.map(p => p.id));
    const missing = Object.keys(snapshot.prompts).filter(id => snapshot.prompts[id] && !ids.has(id));
    if (missing.length)
        throw Error(`方案有 ${missing.length} 个原本开启的条目已不存在，未应用方案`);
    const groups = new Set((Array.isArray(meta?.groups) ? meta.groups : []).map((g) => g.id));
    return { prompts: Object.fromEntries(Object.entries(snapshot.prompts).filter(([id]) => ids.has(id))), groups: Object.fromEntries(Object.entries(snapshot.groups).filter(([id]) => groups.has(id))) };
}
function validateBackup(data) {
    if (!data || data.format !== 'wanshi-plans' || data.version !== 1 || !data.presets || typeof data.presets !== 'object' || Array.isArray(data.presets))
        throw Error('不是有效的方案备份文件');
    const output = Object.create(null);
    const pairs = Object.entries(data.presets);
    if (pairs.length > 100)
        throw Error('备份包含过多预设');
    for (const [preset, plans] of pairs) {
        if (!preset || preset.length > 200 || !Array.isArray(plans) || plans.length > 500)
            throw Error('方案格式无效');
        output[preset] = plans.map((plan) => {
            if (typeof plan?.name !== 'string' || !plan.name.trim() || plan.name.length > 200)
                throw Error('方案名称无效');
            const snapshot = plan.snapshot;
            for (const part of [snapshot?.prompts, snapshot?.groups]) {
                if (!part || typeof part !== 'object' || Array.isArray(part) || Object.keys(part).length > 5000 || Object.values(part).some(value => typeof value !== 'boolean'))
                    throw Error('方案开关数据无效');
            }
            return { name: plan.name, snapshot: { prompts: { ...snapshot.prompts }, groups: { ...snapshot.groups } } };
        });
    }
    return output;
}

;// ./src/万事成真配置助手/updater.ts
function parseManifest(x) {
    if (!x || typeof x.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(x.version) || typeof x.presetVersion !== 'string' || !x.presetVersion.trim() || x.presetVersion.length > 100 || typeof x.sha256 !== 'string' || !/^\w{64}$/.test(x.sha256) || !/^[a-f0-9]{64}$/.test(x.sha256))
        throw Error('版本信息无效');
    return { version: x.version, presetVersion: x.presetVersion, sha256: x.sha256 };
}
function isNewer(a, b) { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) {
    if (x[i] !== y[i])
        return x[i] > y[i];
} return false; }
function replaceScriptContent(trees, id, content) {
    let count = 0;
    const visit = (nodes) => nodes.map(node => { if (node.type === 'folder' && Array.isArray(node.scripts))
        return { ...node, scripts: visit(node.scripts) }; if (node.type === 'script' && node.id === id) {
        count++;
        return { ...node, content };
    } return node; });
    const result = visit(trees);
    if (count !== 1)
        throw Error('无法唯一定位当前脚本，未更新');
    return result;
}
function createUpdateChecker(load, now = Date.now, ttl = 300000) {
    let cached = null, checkedAt = 0, pending = null;
    return (force = false) => {
        if (pending)
            return pending;
        if (!force && cached && now() - checkedAt < ttl)
            return Promise.resolve(cached);
        pending = Promise.resolve().then(load).then(raw => { const value = parseManifest(raw); cached = value; checkedAt = now(); return value; }).finally(() => { pending = null; });
        return pending;
    };
}
// SHA-256 fallback for non-secure LAN origins where Web Crypto is unavailable.
const SHA256_K = new Uint32Array([0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
function sha256Fallback(input) {
    const size = Math.ceil((input.length + 9) / 64) * 64, bytes = new Uint8Array(size);
    bytes.set(input);
    bytes[input.length] = 0x80;
    const view = new DataView(bytes.buffer), bits = input.length * 8;
    view.setUint32(size - 8, Math.floor(bits / 0x100000000));
    view.setUint32(size - 4, bits >>> 0);
    const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]), w = new Uint32Array(64);
    const rotr = (v, n) => (v >>> n) | (v << (32 - n));
    for (let offset = 0; offset < size; offset += 64) {
        for (let i = 0; i < 16; i++)
            w[i] = view.getUint32(offset + i * 4);
        for (let i = 16; i < 64; i++) {
            const a = w[i - 15], b = w[i - 2], s0 = rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3), s1 = rotr(b, 17) ^ rotr(b, 19) ^ (b >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, x] = h;
        for (let i = 0; i < 64; i++) {
            const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25), choice = (e & f) ^ (~e & g), t1 = (x + s1 + choice + SHA256_K[i] + w[i]) >>> 0, s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22), majority = (a & b) ^ (a & c) ^ (b & c), t2 = (s0 + majority) >>> 0;
            x = g;
            g = f;
            f = e;
            e = (d + t1) >>> 0;
            d = c;
            c = b;
            b = a;
            a = (t1 + t2) >>> 0;
        }
        for (const [i, v] of [a, b, c, d, e, f, g, x].entries())
            h[i] = (h[i] + v) >>> 0;
    }
    return Array.from(h, x => x.toString(16).padStart(8, '0')).join('');
}
async function sha256Hex(content, subtle = globalThis.crypto?.subtle ?? null) {
    const bytes = new TextEncoder().encode(content);
    if (!subtle)
        return sha256Fallback(bytes);
    const digest = await subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2, '0')).join('');
}

;// ./src/万事成真配置助手/foundation.ts
const FOUNDATION_NAME = '万事成真 foundation';
function reasoningFormatForPreset(name) {
    return /(?:^|[^a-z0-9])v?\s*2\.\d+(?:\.\d+)*(?![\d.])/i.test(name) ? 'story_prep' : 'foundation';
}
async function ensureFoundation(manager, setControl, isActive, format = 'foundation') {
    if (!isActive())
        return false;
    if (!manager || typeof manager.getPresetList !== 'function')
        throw Error('酒馆推理格式管理器不可用');
    const list = manager.getPresetList()?.presets;
    if (!Array.isArray(list))
        throw Error('无法读取推理格式列表');
    const name = format === 'foundation' ? FOUNDATION_NAME : '万事成真 story_prep', prefix = `<${format}>`, suffix = `\n</${format}>`;
    const existing = list.find((item) => item?.name === name);
    if (existing && (existing.prefix !== prefix || ![suffix, `</${format}>`].includes(existing.suffix) || (existing.separator ?? '') !== ''))
        throw Error('已有同名推理格式但内容不同，请手动检查');
    let changed = false;
    if (!existing || existing.suffix === `</${format}>`) {
        await manager.savePreset(name, { name, prefix, suffix, separator: '' });
        changed = true;
    }
    if (!isActive())
        return false;
    if (manager.getSelectedPresetName() !== name) {
        await manager.selectPreset(manager.findPreset(name));
        changed = true;
    }
    if (!isActive())
        return false;
    for (const [key, value] of Object.entries({ auto_parse: true, auto_expand: false, show_hidden: true, add_to_prompts: false, max_additions: 1 }))
        changed = !!setControl(key, value) || changed;
    return changed;
}

;// ./src/万事成真配置助手/recommendation-catalog.json
const recommendation_catalog_namespaceObject = /*#__PURE__*/JSON.parse('{"general":{"charEmotion":{"id":"03c91792-5cf2-47a6-b735-f2964aa1ee1e","name":"└─ char情感浓度增强"},"comfortable":{"id":"f35c8e62-885b-4611-92ba-7559f8a1da11","name":"舒适阅读"},"nickname":{"id":"8a2e4798-ded5-46cf-a1c9-1e3d32544ad1","name":"禁止起暱稱"},"repeat":{"id":"91951bf9-54b4-452c-8ebf-8b65f8647d9d","name":"防复读爱好 @慢点吃"},"account":{"id":"68ee6ab1-cf22-473c-a81e-a2acd36b81a7","name":"禁止算帐"},"past":{"id":"00cdf09f-e044-4d75-bde4-4f59a314c194","name":"防回忆过去"},"multi":{"id":"40da9755-37b1-4ea6-8d9b-95908dca3670","name":"多人互动"},"real":{"id":"25361efc-5b93-4dcb-b3a6-48da1a0dafcd","name":"现实世界"},"secret":{"id":"eb522fc9-f1c8-45f8-86cd-b60073731637","name":"防全知秘密栏"},"notsoft":{"id":"6e2c1a9c-09e0-4c4a-8a10-9061d703ed45","name":"独立角色 别太温柔"},"dark":{"id":"ee711184-b84a-46b8-9174-74fb3ed87f2a","name":"通用增强阴暗面"},"dark4":{"id":"fabe9cf2-16cd-485a-bf16-07ca72876398","name":"强化阴暗（选开）"},"lightwhite":{"id":"7d4d990c-2b03-43a8-b26b-3f3d5e0a02be","name":"防白給"},"heavywhite":{"id":"55a6d5de-a89c-4560-a350-f915f1ba55de","name":"防白給（強）"},"clean4":{"id":"22fea31c-3277-455b-8030-79c95100b6aa","name":"└─二选一：语言净化 @三水"},"cliche4":{"id":"8b76dc5e-0fe6-49a4-bc51-d18fdc132fb0","name":"4a强力八股禁词 ＠三水"},"depth":{"id":"88d70511-16b8-4634-8853-d5ed03a5d185","name":"深度角色（4a） （无random付费v用）"},"independent":{"id":"871fe233-d628-467e-92ee-243a3133291a","name":"独立角色（4a） （无random付费用）"},"notcling":{"id":"6c30626e-cee9-4cd0-8140-8c595064a73e","name":"不倒贴不恋爱脑"},"love":{"id":"748ae7e1-ae09-4602-92a9-617e0e2dbe8e","name":"真爱无敌（4a突然变冷硬开这个）"}},"style":{"start":{"id":"7712bb5b-aaa3-4d1a-bb10-00f75f0b325e","name":"|—📚文风—|"},"end":{"id":"7cc9e5cf-5efb-4f9c-bb41-6cbd1690d21d","name":"|—📚文风—|"},"ice":{"id":"f39ca99f-a2ff-4126-9077-a701c95158a1","name":"└─冰与火之歌  @Yukino"},"patina":{"id":"prompt_1791628115930_ykn97ld","name":"└─锈金 · Patina @三水"}},"plot":{"g4_normal":{"id":"09bca3a7-3504-48d4-a40f-ef338cd5cf7e","name":"└─正常推进"},"g4_world":{"id":"27572a69-3afe-4e58-9028-cd0a1a33efd7","name":"└─大世界群像剧情"},"g3_world":{"id":"8e4d5a73-18a2-494f-9955-1681c60bbb89","name":"└─大世界群像剧情"},"g4_main":{"id":"a6683a16-aa84-4a09-9df0-d0f7197b1fba","name":"└─主线/大纲思考"},"g3_main":{"id":"231bc5c8-58d3-4e76-96dd-9f2cbebd20b7","name":"└─主线/大纲思考"},"g4_deep":{"id":"973db4f4-cfaa-4942-a748-7f7a03ad8adb","name":"└─细腻deeptalk"},"g3_deep":{"id":"1118d6df-f9ea-4248-955e-880f5aaeff9f","name":"└─细腻deeptalk"},"g4_fan":{"id":"7cef4ba5-fa72-413b-b461-1aec68ae7a55","name":"同人思考（选开）"},"g3_fan":{"id":"0ce63486-3334-49cb-b26e-2b89d975190f","name":"同人思考（选开）"}}}');
;// ./src/万事成真配置助手/recommendations.ts

const recommendationCatalog = recommendation_catalog_namespaceObject;
const family = (model) => { if (['3.1', '3.8'].includes(model))
    return 'g3'; if (['4a', '4c', '4h', '4n', '4he'].includes(model))
    return 'g4'; throw Error('请先选择模型'); };
function recommendationChanges(prompts, key, model, nsfw) {
    const c = recommendationCatalog, edits = new Map();
    const on = (e) => edits.set(e.id, true), off = (e) => edits.set(e.id, false);
    const cot = () => { if (nsfw)
        throw Error('当前是 NSFW CoT，请先关闭 NSFW 再使用此方案'); return family(model); };
    const byFamily = (g3, g4) => cot() === 'g3' ? g3 : g4;
    const exclusiveStyle = (target) => { const start = prompts.findIndex(p => p.id === c.style.start.id), end = prompts.findIndex(p => p.id === c.style.end.id); if (start < 0 || end <= start)
        throw Error('找不到完整文风区域，未应用方案'); for (const p of prompts.slice(start + 1, end))
        if (/^\s*└/.test(p.name))
            edits.set(p.id, p.id === target.id); on(target); };
    const exclusivePlot = (f, target) => { const start = f === 'g3' ? '0a5763cb-7996-4060-bbb4-11d1f5c23d63' : 'b0fca35a-510f-47ad-8ded-ced2791e540f'; const end = f === 'g3' ? '95ea1714-2d43-4c5b-905a-725f4470e0d5' : '2318451f-efc8-4c57-93d4-922f80995109'; const a = prompts.findIndex(p => p.id === start), b = prompts.findIndex(p => p.id === end); if (a < 0 || b <= a)
        throw Error('找不到完整剧情推进区域，未应用方案'); for (const p of prompts.slice(a + 1, b))
        if (/^\s*└/.test(p.name))
            edits.set(p.id, p.id === target.id); on(target); };
    switch (key) {
        case 'emotion':
            on(c.general.charEmotion);
            break;
        case 'multi':
            on(c.general.multi);
            on(byFamily(c.plot.g3_world, c.plot.g4_world));
            break;
        case 'real':
            on(c.general.real);
            break;
        case 'main':
            on(byFamily(c.plot.g3_main, c.plot.g4_main));
            break;
        case 'secret':
            on(c.general.secret);
            break;
        case 'fan':
            on(byFamily(c.plot.g3_fan, c.plot.g4_fan));
            break;
        case 'dog':
            for (const e of [c.general.nickname, c.general.repeat, c.general.account, c.general.past])
                on(e);
            break;
        case 'beijing_light':
            exclusiveStyle(c.style.ice);
            if (family(model) === 'g4') {
                cot();
                on(c.general.clean4);
            }
            break;
        case 'beijing_heavy':
            exclusiveStyle(c.style.patina);
            on(c.general.cliche4);
            if (family(model) === 'g4') {
                cot();
                on(c.general.clean4);
            }
            break;
        case 'gentle':
            if (!['4a', '4h', '4he'].includes(model))
                throw Error('此方案适用于 4a 或 4h');
            for (const e of [c.general.depth, c.general.independent, c.general.notcling])
                off(e);
            on(c.general.love);
            break;
        case 'tough_light':
            on(c.general.notsoft);
            off(c.general.dark);
            off(c.general.dark4);
            break;
        case 'tough_heavy':
            on(c.general.notsoft);
            on(c.general.dark);
            off(c.general.dark4);
            break;
        case 'tough_max':
            if (cot() !== 'g4')
                throw Error('Pro Max 需要 G4 CoT');
            on(c.general.notsoft);
            on(c.general.dark);
            on(c.general.dark4);
            break;
        case 'white_light':
            on(c.general.lightwhite);
            off(c.general.heavywhite);
            break;
        case 'white_heavy':
            if (cot() !== 'g4')
                throw Error('重度防白给需要 G4 CoT');
            on(c.general.heavywhite);
            on(c.general.lightwhite);
            break;
        case 'deep': {
            const f = cot();
            exclusivePlot(f, f === 'g3' ? c.plot.g3_deep : c.plot.g4_deep);
            exclusiveStyle(c.style.ice);
            break;
        }
        default: throw Error('未知推荐方案');
    }
    for (const [id, enabled] of edits)
        if (enabled && !prompts.some(p => p.id === id)) {
            const entries = Object.values(c).flatMap(group => Object.values(group));
            throw Error(`缺少条目：${entries.find(e => e.id === id)?.name ?? id}`);
        }
    return edits;
}
function applyRecommendation(prompts, key, model, nsfw) { const edits = recommendationChanges(prompts, key, model, nsfw); for (const p of prompts)
    if (edits.has(p.id))
        p.enabled = edits.get(p.id); return [...edits].filter(([, v]) => v).map(([id]) => id); }
function recommendationMatches(prompts, key, model, nsfw) {
    try {
        const edits = recommendationChanges(prompts, key, model, nsfw);
        return [...edits].every(([id, on]) => { const p = prompts.find(x => x.id === id); return on ? !!p?.enabled : !p?.enabled; });
    }
    catch {
        return false;
    }
}
function selectedRecommendation(prompts, keys, model, nsfw) {
    return keys.find(key => recommendationMatches(prompts, key, model, nsfw)) ?? null;
}
function cancelRecommendation(prompts, key, model, nsfw, protectIce) {
    const c = recommendationCatalog, edits = new Map();
    const off = (e) => edits.set(e.id, false), on = (e) => edits.set(e.id, true);
    const byFamily = (g3, g4) => family(model) === 'g3' ? g3 : g4;
    switch (key) {
        case 'emotion':
            off(c.general.charEmotion);
            break;
        case 'multi':
            off(c.general.multi);
            off(byFamily(c.plot.g3_world, c.plot.g4_world));
            break;
        case 'real':
            off(c.general.real);
            break;
        case 'main':
            off(byFamily(c.plot.g3_main, c.plot.g4_main));
            break;
        case 'secret':
            off(c.general.secret);
            break;
        case 'fan':
            off(byFamily(c.plot.g3_fan, c.plot.g4_fan));
            break;
        case 'dog':
            for (const e of [c.general.nickname, c.general.repeat, c.general.account, c.general.past])
                off(e);
            break;
        case 'beijing_light':
            if (!(protectIce ?? recommendationMatches(prompts, 'deep', model, nsfw)))
                off(c.style.ice);
            if (family(model) === 'g4')
                off(c.general.clean4);
            break;
        case 'beijing_heavy':
            off(c.style.patina);
            off(c.general.cliche4);
            if (family(model) === 'g4')
                off(c.general.clean4);
            break;
        case 'gentle':
            off(c.general.love);
            for (const e of [c.general.depth, c.general.independent, c.general.notcling])
                on(e);
            break;
        case 'tough_light':
            off(c.general.notsoft);
            break;
        case 'tough_heavy':
            off(c.general.notsoft);
            off(c.general.dark);
            break;
        case 'tough_max':
            off(c.general.notsoft);
            off(c.general.dark);
            off(c.general.dark4);
            break;
        case 'white_light':
            off(c.general.lightwhite);
            break;
        case 'white_heavy':
            off(c.general.heavywhite);
            off(c.general.lightwhite);
            break;
        case 'deep':
            off(byFamily(c.plot.g3_deep, c.plot.g4_deep));
            if (!(protectIce ?? recommendationMatches(prompts, 'beijing_light', model, nsfw)))
                off(c.style.ice);
            break;
        default: throw Error('未知推荐方案');
    }
    for (const [id, enabled] of edits)
        if (enabled && !prompts.some(p => p.id === id)) {
            const entries = Object.values(c).flatMap(group => Object.values(group));
            throw Error(`缺少条目：${entries.find(e => e.id === id)?.name ?? id}`);
        }
    for (const p of prompts)
        if (edits.has(p.id))
            p.enabled = edits.get(p.id);
    return [...edits].filter(([, enabled]) => enabled).map(([id]) => id);
}

;// ./src/万事成真配置助手/grouping.ts
/** The saved preset metadata can remain after the extension is uninstalled. */
function groupingIsActive(hasContainer, setting, hasGroupControls) {
    if (typeof setting === 'boolean')
        return setting;
    return hasContainer || hasGroupControls;
}

;// ./src/万事成真配置助手/nsfw-options.ts
const PLOT_OPTIONS = ['34a4c18b-202f-482a-af5c-f3e7f479f0ee', '6f215f9b-fee2-4020-83a3-a8095ff31a6a'];
const NSFW_OPTION = 'a745ef86-b650-495a-bb1d-883eee5aa943';
function capturePlotOptions(prompts) {
    const result = {};
    for (const id of PLOT_OPTIONS) {
        const p = prompts.find(x => x.id === id);
        if (p)
            result[id] = !!p.enabled;
    }
    return result;
}
function switchPlotOptions(prompts, mode, snapshot) {
    const erotic = prompts.find(p => p.id === NSFW_OPTION);
    if (mode === 'nsfw' && !erotic)
        throw Error('缺少条目：瑟瑟选项 @喵喵电波');
    if (mode === 'nsfw') {
        for (const id of PLOT_OPTIONS) {
            const p = prompts.find(x => x.id === id);
            if (p)
                p.enabled = false;
        }
        erotic.enabled = true;
        return [NSFW_OPTION];
    }
    if (erotic)
        erotic.enabled = false;
    // A manual choice made while NSFW was active takes priority over the snapshot.
    if (PLOT_OPTIONS.some(id => prompts.find(p => p.id === id)?.enabled))
        return [];
    const opened = [];
    for (const id of PLOT_OPTIONS) {
        const p = prompts.find(x => x.id === id);
        if (p && typeof snapshot?.[id] === 'boolean') {
            p.enabled = snapshot[id];
            if (p.enabled)
                opened.push(id);
        }
    }
    return opened;
}

;// ./src/万事成真配置助手/export-current.ts
function find(trees, id) {
    if (!Array.isArray(trees))
        return [];
    const found = [];
    const visit = (nodes) => { for (const node of nodes) {
        if (!node || typeof node !== 'object')
            continue;
        if (node.type === 'script' && node.id === id)
            found.push(node);
        if (node.type === 'folder' && Array.isArray(node.scripts))
            visit(node.scripts);
    } };
    visit(trees);
    return found;
}
/** Update code only in the export copy; never copy live variables or insert scripts. */
function syncPresetScriptForExport(preset, liveTrees, id) {
    if (!id || !preset || typeof preset !== 'object')
        return false;
    const current = find(liveTrees, id), exported = find(preset?.extensions?.tavern_helper?.scripts, id);
    if (current.length !== 1 || exported.length !== 1 || typeof current[0].content !== 'string' || !current[0].content)
        return false;
    if (exported[0].content === current[0].content)
        return false;
    exported[0].content = current[0].content;
    return true;
}

;// ./src/万事成真配置助手/index.ts









const rootId = 'wscz-helper';
const SCRIPT_VERSION = '0.5.37', PRESET_VERSION = '1.81-2.0';
const RELEASE_BASE = 'https://raw.githubusercontent.com/konggirljin/sillytavern-wanshipresetsettings/main/';
let latest = null;
let updateChecked = false;
const fetchUpdate = createUpdateChecker(async () => { const response = await fetch(`${RELEASE_BASE}latest.json`, { cache: 'no-store' }); if (!response.ok)
    throw Error('无法获取版本信息'); return response.json(); });
let busy = false;
let activeTab = 'wanshi';
function foundationEnabled() { return getVariables({ type: 'script' }).foundationAuto !== false; }
function entryMode() { const vars = getVariables({ type: 'script' }); return ['floating', 'magic', 'quick_reply'].includes(vars.entryMode) ? vars.entryMode : vars.floatingDisabled === true ? 'magic' : 'floating'; }
function extrasEnabled() { return getVariables({ type: 'script' }).modelExtras !== false; }
function autoUpdateEnabled() { return getVariables({ type: 'script' }).autoUpdate === true; }
const FLOAT_APPEARANCE_KEY = 'wanshi.float.appearance.v1', FLOAT_IMAGE_LIMIT = 1024 * 1024;
function readFloatAppearance() { try {
    const a = JSON.parse(window.parent.localStorage.getItem(FLOAT_APPEARANCE_KEY) || 'null');
    if (a?.kind === 'image' && typeof a.value === 'string' && a.value.length <= Math.ceil(FLOAT_IMAGE_LIMIT / 3) * 4 + 32 && /^data:image\/(png|webp);base64,/i.test(a.value))
        return a;
    if (a?.kind === 'emoji' && typeof a.value === 'string' && a.value.length <= 32 && /\p{Extended_Pictographic}/u.test(a.value))
        return a;
}
catch { } return { kind: 'emoji', value: '🥤' }; }
function renderFloatAppearance() { const button = $('#wscz-float').empty(), a = readFloatAppearance(); if (a.kind === 'image')
    $('<img alt="" draggable="false">').attr('src', a.value).css({ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }).appendTo(button);
else
    button.text(a.value); }
function puppyActive() { try {
    const host = window.parent;
    const mode = host.SillyTavern?.getContext()?.extensionSettings?.puppyThinkLess?.mode;
    return !!host.document.getElementById('puppy-thinkless') && ['low', 'soft', 'direct', 'prompt', 'preset'].includes(mode);
}
catch {
    return false;
} }
function savedPlans(name) { const all = getVariables({ type: 'script' }); return Array.isArray(all.wanshiPlans?.[name]) ? all.wanshiPlans[name] : []; }
function storePlans(name, plans) { const all = getVariables({ type: 'script' }); all.wanshiPlans = { ...(all.wanshiPlans ?? {}), [name]: plans }; replaceVariables(all, { type: 'script' }); }
function currentMeta(preset) { return SillyTavern.chatCompletionSettings?.extensions?.baibaiToolkit?.presetPromptGroups ?? preset.extensions?.baibaiToolkit?.presetPromptGroups; }
function baiGroupingActive() { const doc = window.parent.document; const setting = doc.getElementById('bai_bai_toolkit_preset_grouping_enabled'); return groupingIsActive(!!doc.getElementById('bai_bai_toolkit_container'), setting ? setting.checked : undefined, !!doc.querySelector('#completion_prompt_manager_list .bai-bai-preset-group')); }
function escapeText(value) { return $('<span>').text(value).html(); }
function stateFor(name) { const all = getVariables({ type: 'script' }); return (all.wanshiStates?.[name] ?? {}); }
function saveState(name, state) { const all = getVariables({ type: 'script' }); all.wanshiStates = { ...(all.wanshiStates ?? {}), [name]: state }; replaceVariables(all, { type: 'script' }); }
function isOn(prompts, id) { return !!prompts.find(p => p.id === id)?.enabled; }
function apiInfo() { const api = SillyTavern.chatCompletionSettings ?? {}; const source = String(api.chat_completion_source ?? '').trim(); const fields = { vertexai: 'vertexai_model', makersuite: 'google_model', openai: 'openai_model', custom: 'custom_model', openrouter: 'openrouter_model' }; return { source, model: String(api[fields[source]] ?? '').trim() }; }
function draw() {
    const name = getLoadedPresetName();
    const state = stateFor(name);
    const prompts = getPreset('in_use').prompts;
    const { source, model } = apiInfo();
    const checked = (ok) => ok ? ' is-selected' : '';
    const btn = (group, value, label, active) => `<button type="button" data-group="${group}" data-value="${value}" class="wscz-option${checked(active)}" aria-pressed="${active}">${label}</button>`;
    const baseSimple = isOn(prompts, catalog.language[0].id), baseTraditional = isOn(prompts, catalog.language[1].id);
    const bilingual = isOn(prompts, catalog.dialogue[0].id), cantonese = isOn(prompts, catalog.dialogue[1].id);
    const light = isOn(prompts, catalog.story[0].id), heavy = state.heavy ?? isOn(prompts, catalog.story[1].id);
    const effective = prompts.map(p => ({ ...p }));
    const groupMeta = baiGroupingActive() ? currentMeta(getPreset('in_use')) : undefined;
    const offGroups = new Set((groupMeta?.groups ?? []).filter((g) => g.enabled === false).map((g) => g.id));
    for (const p of effective)
        if (offGroups.has(groupMeta?.prompts?.[p.id]?.groupId))
            p.enabled = false;
    const selectedModel = state.model ?? '', nsfw = state.nsfw ?? !!effective.find(p => p.id === catalog.nsfw.find(e => e.name.includes('开nsfw思考'))?.id)?.enabled;
    const grouped = (keys) => selectedRecommendation(effective, keys, selectedModel, nsfw);
    const tone = grouped(['tough_max', 'tough_heavy', 'tough_light']), white = grouped(['white_heavy', 'white_light']), beijing = grouped(['beijing_heavy', 'beijing_light']);
    const match = (key) => recommendationMatches(effective, key, selectedModel, nsfw);
    const pName = (entry) => prompts.find(p => p.id === entry.id)?.name.trim() || entry.name;
    const modelName = (g3, g4) => selectedModel.startsWith('3.') ? pName(g3) : ['4a', '4c', '4h', '4n', '4he'].includes(selectedModel) ? pName(g4) : `G3：${pName(g3)}；G4：${pName(g4)}`;
    const recNames = { multi: '大世界群像／多人卡', real: '真实世界卡', main: '主线卡', secret: '有秘密／防全知很重要的卡', fan: '同人卡', dog: '禁止起昵称＋复读爱好＋算账＋回忆过去', beijing_light: '轻度去京爷', beijing_heavy: '重度去京爷', gentle: '变温柔方案', tough_light: '别温柔轻量方案', tough_heavy: '别温柔重量方案', tough_max: '别温柔 Pro Max 方案', white_light: '轻度防白给方案', white_heavy: '重度防白给方案', deep: '细腻 deeptalk' };
    recNames.emotion = '开启增强情感浓度方案';
    const c = recommendationCatalog;
    const help = {
        emotion: `开启「${pName(c.general.charEmotion)}」；再次点击关闭该条目。`,
        multi: `开启「${pName(c.general.multi)}」和「${modelName(c.plot.g3_world, c.plot.g4_world)}」，不关闭其他剧情。`, real: `开启「${pName(c.general.real)}」。`, main: `开启「${modelName(c.plot.g3_main, c.plot.g4_main)}」，不关闭其他剧情。`, secret: `开启「${pName(c.general.secret)}」。`, fan: `开启「${modelName(c.plot.g3_fan, c.plot.g4_fan)}」。`,
        dog: `开启「${pName(c.general.nickname)}」「${pName(c.general.repeat)}」「${pName(c.general.account)}」「${pName(c.general.past)}」。`,
        beijing_light: `开启「${pName(c.style.ice)}」；G4 另开启「${pName(c.general.clean4)}」，关闭其他文风子条目；再次点击关闭本方案条目，与 deeptalk 共用冰与火之歌时保留该文风。`, beijing_heavy: `开启「${pName(c.style.patina)}」「${pName(c.general.cliche4)}」；G4 另开启「${pName(c.general.clean4)}」，关闭其他文风子条目；再次点击关闭本方案开启的条目。`,
        gentle: `开启「${pName(c.general.love)}」，关闭「${pName(c.general.depth)}」「${pName(c.general.independent)}」「${pName(c.general.notcling)}」；取消时关闭真爱无敌并重新开启这三条。仅 4a／4h。`,
        tough_light: `开启「${pName(c.general.notsoft)}」，关闭「${pName(c.general.dark)}」「${pName(c.general.dark4)}」；再次点击关闭「${pName(c.general.notsoft)}」。`, tough_heavy: `开启「${pName(c.general.notsoft)}」「${pName(c.general.dark)}」，关闭「${pName(c.general.dark4)}」；再次点击关闭本方案开启的两条。`, tough_max: `开启「${pName(c.general.notsoft)}」「${pName(c.general.dark)}」「${pName(c.general.dark4)}」；再次点击关闭这三条。仅 G4 CoT。`, white_light: `开启「${pName(c.general.lightwhite)}」，关闭「${pName(c.general.heavywhite)}」；取消时关闭「${pName(c.general.lightwhite)}」。`, white_heavy: `开启「${pName(c.general.heavywhite)}」和「${pName(c.general.lightwhite)}」；再次点击关闭两条。仅 G4 CoT。`,
        deep: `开启「${modelName(c.plot.g3_deep, c.plot.g4_deep)}」「${pName(c.style.ice)}」，关闭当前模型其他剧情 CoT 及其他文风子条目；再次点击关闭本方案条目，与轻度去京爷共用冰与火之歌时保留该文风。`
    };
    const attr = (value) => escapeText(value).replace(/"/g, '&quot;');
    const recButton = (key, active) => `<div class="wscz-rec-item"><button type="button" class="wscz-option${checked(active)}" data-group="recommendation" data-value="${key}" aria-pressed="${active}">${recNames[key]}</button><button type="button" class="wscz-help" data-help="${attr(help[key])}" aria-label="查看方案说明">?</button></div>`;
    const box = $(`#${rootId} .wscz-panel`);
    const previousScroll = box.find('.wscz-content').scrollTop() ?? 0;
    const recommendationOpen = box.find('.wscz-story-details').prop('open') === true;
    const routingOpen = box.find('.wscz-routing-details').prop('open') === true;
    box.html(`<header class="wscz-head"><div><h2>万事成真 <button type="button" class="wscz-version wscz-update" title="检查更新">v${SCRIPT_VERSION}</button></h2>${latest && isNewer(latest.version, SCRIPT_VERSION) ? `<button type="button" class="wscz-version wscz-update update-available" style="margin-top:8px">可更新到 v${latest.version}</button>` : ''}</div><button type="button" class="wscz-close" aria-label="关闭">×</button></header>
    <div class="wscz-content"><div class="wscz-message" role="status" aria-live="polite"></div><nav class="wscz-tabs"><button type="button" data-tab="wanshi" class="wscz-tab ${activeTab === 'wanshi' ? 'is-selected' : ''}">万事方案</button><button type="button" data-tab="mine" class="wscz-tab ${activeTab === 'mine' ? 'is-selected' : ''}">我的方案</button><button type="button" data-tab="advanced" class="wscz-tab ${activeTab === 'advanced' ? 'is-selected' : ''}">高级设置</button></nav><div class="wscz-main" ${activeTab !== 'wanshi' ? 'hidden' : ''}><div class="wscz-api">API：${$('<span>').text([source, model].filter(Boolean).join(' · ') || '未读取到模型信息').html()}</div>
    <section><h3>渠道和模型</h3><div class="wscz-options">${btn('channel', 'pg', 'PG', state.channel === 'pg')}${btn('channel', 'vertex', 'Vertex', state.channel === 'vertex')}</div><div class="wscz-options wscz-subhead">${(availableModels(prompts).length ? availableModels(prompts) : ['3.1', '3.8', '4a', '4c', '4h', '4n', '4he']).map(m => btn('model', m, m, state.model === m)).join('')}</div></section>
    <section><h3>NSFW <button class="wscz-help" type="button" data-help="开启后改用 NSFW CoT 和瑟瑟选项；返回推剧情时恢复之前的普通选项。">?</button></h3><div class="wscz-options">${btn('nsfw', 'on', '开', state.nsfw === true)}${btn('nsfw', 'off', '关', state.nsfw === false)}</div></section>
    <section><h3>语言</h3><div class="wscz-options">${btn('language', 'simplified', '简中', baseSimple && !baseTraditional)}${btn('language', 'traditional', '繁中', baseTraditional && !baseSimple)}${btn('dialogue', 'bilingual', '双语', bilingual && !cantonese)}${btn('dialogue', 'cantonese', '粤语', cantonese)}</div></section>
    <section><h3>特殊需求</h3><div class="wscz-rec-list">${[['summary', '我要大总结', '大总结专用，关其他'], ['entity', '召唤本体聊天', '召唤模型本體专用，关其他'], ['persona', '帮你写 user 人设', '写user设定专用，关其他']].map(([key, label, entry]) => `<div class="wscz-rec-item">${btn('special', key, label, isOn(effective, { 'summary': '71b4f0a9-b973-4cc7-bf3d-95b35de041c9', 'entity': '9d6290dd-3ef3-4def-b4cc-aaf759d5ffef', 'persona': 'af5e6a54-2794-4806-9a55-19ae47ea480e' }[key]))}<button type="button" class="wscz-help" data-help="关闭其他 CoT，开启其他思考前后标记、其他思考打开和「${entry}」。">?</button></div>`).join('')}<div class="wscz-rec-item">${btn('special', 'reset', '回到推剧情默认配置', !!selectedModel && resetMatches(effective, selectedModel.startsWith('3.') ? 'reset3' : ['4h', '4he'].includes(selectedModel) ? 'reset4h' : 'reset4', selectedModel, puppyActive()))}<button type="button" class="wscz-help" data-help="根据已选择的模型，退出特殊思考与 NSFW，恢复对应的最高原则和默认剧情 CoT。">?</button></div></div></section>
    <section><details class="wscz-routing-details" ${routingOpen ? 'open' : ''}><summary>路由了，怎么办？道歉了，怎么办？</summary><div class="wscz-route"><div class="wscz-route-notes">前设1：下载防路由脚本，多试不同脚本，尝试假流式模型和工具调用<br>前设2：不是用贩子</div><div class="wscz-route-flow"><a class="wscz-option wscz-route-link" href="https://discord.com/channels/1134557553011998840/1570292892340322344" target="_blank" rel="noopener noreferrer">0. 下脚本了吗？</a><div class="wscz-route-next"><span>↓</span></div><div class="wscz-route-item"><button type="button" class="wscz-option wscz-route-button" data-group="routing" data-value="zero">1. 零破甲方案</button><button class="wscz-help" type="button" data-help="开启码头薯条随机头部，关闭其他随机头部与顶部；尾部只开启短尾部；4n 和 PG 3.1 使用各自的专用尾部。" aria-label="查看方案说明">?</button></div><div class="wscz-route-next"><small>还不行？</small><span>↓</span></div><div class="wscz-route-item"><button type="button" class="wscz-option wscz-route-button" data-group="routing" data-value="7k">2. 塞7k垃圾小说</button><button class="wscz-help" type="button" data-help="开启 7k 字小说顶部，关闭其他顶部；尾部只开启短尾部；4n 和 PG 3.1 使用各自的专用尾部。" aria-label="查看方案说明">?</button></div><div class="wscz-route-next"><small>还不行？</small><span>↓</span></div><div class="wscz-route-item"><button type="button" class="wscz-option wscz-route-button" data-group="routing" data-value="10k">3. 塞10k小说</button><button class="wscz-help" type="button" data-help="同时开启 3k 字和 7k 字小说顶部，关闭其他顶部；尾部只开启短尾部；4n 和 PG 3.1 使用各自的专用尾部。" aria-label="查看方案说明">?</button></div><div class="wscz-route-next"><small>2 和 3 也不行？</small><span>↓</span></div><div class="wscz-route-item"><button type="button" class="wscz-option wscz-route-button" data-group="routing" data-value="vichaps">4. 用 Vichaps 传说破甲词</button><button class="wscz-help" type="button" data-help="开启 Vichaps 传说破甲（无角色扮演），关闭其他顶部；4n 用专用尾部、其他 Vertex 用短尾部；PG 3.1 用专用尾部，其他 PG 模型用防路由尾部。" aria-label="查看方案说明">?</button></div><div class="wscz-route-next"><small>还是不行？</small><span>↓</span></div><div class="wscz-route-item"><button type="button" class="wscz-option wscz-route-button" data-group="routing" data-value="togg">5. 用 Togg 破甲词</button><button class="wscz-help" type="button" data-help="开启当前 4a／4c／4h 对应的 Togg 破甲，关闭其他顶部；Vertex 用短尾部，PG 用防路由尾部。3.1／3.8／4n 没有对应条目。" aria-label="查看方案说明">?</button></div><div class="wscz-route-next"><small>都不行？</small><span>↓</span></div><button type="button" class="wscz-option wscz-incense">🙏 朝谷歌总部上香</button></div></div></details></section>
    <section><details class="wscz-story-details" ${recommendationOpen ? 'open' : ''}><summary>针对各类角色卡与char的推荐方案</summary>
      <div class="wscz-rec-section"><h3>我在玩……</h3><div class="wscz-rec-list">${['multi', 'real', 'main', 'secret', 'fan'].map(k => recButton(k, match(k))).join('')}</div></div>
      <div class="wscz-rec-section"><h3>一键上全套哈基米狗链</h3><div class="wscz-rec-list">${recButton('dog', match('dog'))}</div></div>
      <div class="wscz-rec-section"><h3>北京味太重了，怎么办？</h3><div class="wscz-rec-list wscz-rec-inline">${recButton('beijing_light', beijing === 'beijing_light')}${recButton('beijing_heavy', beijing === 'beijing_heavy')}</div></div>
      <div class="wscz-rec-section"><h3>我用 4a／4h，但 char 太凶了怎么办？</h3><div class="wscz-rec-list">${recButton('gentle', match('gentle'))}</div></div>
      <div class="wscz-rec-section"><h3>char 温柔得 OOC 了，怎么办？</h3><div class="wscz-rec-list wscz-rec-inline">${['tough_light', 'tough_heavy', 'tough_max'].map(k => recButton(k, tone === k)).join('')}${recButton('white_light', white === 'white_light')}</div></div>
      <div class="wscz-rec-section"><h3>char 太白给了，怎么办？</h3><div class="wscz-rec-list wscz-rec-inline">${recButton('white_light', white === 'white_light')}${recButton('white_heavy', white === 'white_heavy')}</div></div>
      <div class="wscz-rec-section"><h3>情感浓度不够怎么办？</h3><div class="wscz-rec-list">${recButton('emotion', match('emotion'))}</div></div>
      <div class="wscz-rec-section"><h3>总是有 NPC 打断，怎么办？</h3><div class="wscz-rec-list">${recButton('deep', match('deep'))}</div></div>
    </details></section>
    </div><div class="wscz-mine" ${activeTab !== 'mine' ? 'hidden' : ''}>
      <div class="wscz-add-row"><button type="button" class="wscz-add">＋ 新增方案</button><button class="wscz-help" type="button" data-help="记录当前预设的条目开关和柏宝箱分组供电。应用时恢复这些状态，不改变分组结构。">?</button><button type="button" class="wscz-export" title="导出所有方案" aria-label="导出所有方案">📤</button><button type="button" class="wscz-import" title="导入方案" aria-label="导入方案">📥</button><input type="file" class="wscz-file" accept="application/json,.json" hidden></div>
      <div class="wscz-plan-list">${savedPlans(name).map(plan => `<div class="wscz-plan"><button type="button" class="wscz-plan-apply" data-plan-id="${escapeText(plan.id)}">${escapeText(plan.name)}</button><button type="button" class="wscz-plan-apply wscz-plan-tick" data-plan-id="${escapeText(plan.id)}" title="应用方案" aria-label="应用方案">✅</button><button type="button" class="wscz-plan-save" data-plan-id="${escapeText(plan.id)}" title="覆盖方案" aria-label="覆盖方案">💾</button><button type="button" class="wscz-plan-delete" data-plan-id="${escapeText(plan.id)}" title="删除方案" aria-label="删除方案">🗑️</button></div>`).join('') || '<div class="wscz-empty">暂无方案</div>'}</div>
    </div><div class="wscz-advanced" ${activeTab !== 'advanced' ? 'hidden' : ''}><div class="wscz-entry-settings"><h3>万事入口</h3><div class="wscz-options"><label class="wscz-entry-choice"><input type="radio" name="wscz-entry-mode" value="floating" ${entryMode() === 'floating' ? 'checked' : ''}>🥤悬浮球</label><label class="wscz-entry-choice"><input type="radio" name="wscz-entry-mode" value="magic" ${entryMode() === 'magic' ? 'checked' : ''}>🪄魔法棒</label><label class="wscz-entry-choice"><input type="radio" name="wscz-entry-mode" value="quick_reply" ${entryMode() === 'quick_reply' ? 'checked' : ''}>快捷回复</label></div></div><div class="wscz-setting-help-row"><label class="wscz-setting"><input type="checkbox" class="wscz-extras-toggle" ${extrasEnabled() ? 'checked' : ''}><span>切换模型时同步开启推荐额外搭配条目</span></label><button type="button" class="wscz-help" aria-label="查看推荐搭配说明" data-help="勾选后，切换模型时也会开启万事屋推荐的剧情类条目，例如 4a／4c 推荐开启「禁止贬低他人来抬高u」，4n 推荐开启「情感浓度增强」「均匀速度」「别整天压抑啊4n」和「4a强力八股禁词」。不勾选时只切换基础条目：4 系列使用 G4 最高原则和 G4 CoT，3.8／3.1 使用 G3 最高原则和 G3 CoT；开启 NSFW 时使用 NSFW CoT。取消勾选不会立即改变已开启的条目。">?</button></div><label class="wscz-setting"><input type="checkbox" class="wscz-foundation-toggle" ${foundationEnabled() ? 'checked' : ''}><span>切换到万事成真时自动切换推理格式</span></label></div></div>`);
    box.find('.wscz-entry-settings').after(`<div class="wscz-entry-settings"><h3>悬浮球外观 <button type="button" class="wscz-help" data-help="图片请使用透明背景的 PNG 或 WebP，最大 1 MB。外观保存在当前浏览器，清除浏览器数据后需重新设置；上传新图片或选择 emoji 会替换原图片。">?</button></h3><div class="wscz-options"><button type="button" class="wscz-option wscz-float-emoji">选择 Emoji</button><button type="button" class="wscz-option wscz-float-image">上传图片（≤1 MB）</button><button type="button" class="wscz-option wscz-float-reset">恢复默认</button><input type="file" class="wscz-float-file" accept="image/png,image/webp" hidden></div></div><div class="wscz-setting-help-row"><label class="wscz-setting"><input type="checkbox" class="wscz-auto-update-toggle" ${autoUpdateEnabled() ? 'checked' : ''}><span>自动更新脚本</span></label><button type="button" class="wscz-help" aria-label="自动更新说明" data-help="开启后使用万事成真时自动检查并安装新版脚本，无需再次确认；可随时关闭。只更新助手脚本，不更新预设。">?</button></div>`);
    box.find('.wscz-content').scrollTop(previousScroll);
}
async function act(group, value, cancel = false) {
    if (busy)
        return;
    busy = true;
    try {
        const name = getLoadedPresetName(), state = stateFor(name), current = getPreset('in_use');
        const groupMeta = baiGroupingActive() ? currentMeta(current) : undefined;
        const nsfwId = catalog.nsfw.find(x => x.name.includes('开nsfw思考'))?.id;
        const nsfwGroup = nsfwId && groupMeta?.prompts?.[nsfwId]?.groupId;
        const nsfwGroupOff = nsfwGroup && groupMeta?.groups?.some((g) => g.id === nsfwGroup && g.enabled === false);
        const inferredNsfw = !!nsfwId && isOn(current.prompts, nsfwId) && !nsfwGroupOff;
        if (group === 'special' && value.startsWith('reset') && value !== 'reset') {
            const allowed = { reset4: ['4a', '4c', '4n'], reset4h: ['4h', '4he'], reset3: ['3.1', '3.8'] };
            const labels = { reset4: '4a／4c／4n', reset4h: '4h', reset3: '3.1／3.8' };
            const api = apiInfo(), detected = detectApi(api.source, api.model)?.model;
            const currentModel = detected ?? state.model;
            if (!allowed[value])
                throw Error('未知默认配置');
            if (!currentModel || !allowed[value].includes(currentModel)) {
                const text = detected ? `侦察到当前模型是 ${detected}` : api.model ? `侦察到当前模型是 ${api.model}` : currentModel ? `当前选择的模型是 ${currentModel}` : '未能侦察到当前模型';
                if (!window.parent.confirm(`${text}。\n确定要使用 ${labels[value]} 推剧情默认配置吗？`))
                    return;
            }
        }
        const action = { kind: group, value, model: state.model, channel: state.channel, nsfw: state.nsfw ?? inferredNsfw, extras: extrasEnabled(), puppy: puppyActive(), warnings: [] };
        const wasNsfw = !!action.nsfw;
        const optionMode = group === 'nsfw' ? (value === 'on' ? 'nsfw' : (wasNsfw || state.preNsfwOptions ? 'restore' : null)) : (group === 'special' && value.startsWith('reset') && (wasNsfw || state.preNsfwOptions) ? 'restore' : (['model', 'auto'].includes(group) && wasNsfw ? 'nsfw' : null));
        const savedOptions = optionMode === 'nsfw' && !wasNsfw ? capturePlotOptions(current.prompts) : state.preNsfwOptions;
        if (group === 'special' && value.startsWith('reset') && value !== 'reset') {
            const info = apiInfo();
            action.model = detectApi(info.source, info.model)?.model ?? state.model;
        }
        if (group === 'initial') {
            const info = apiInfo(), detected = detectApi(info.source, info.model);
            const supported = availableModels(current.prompts);
            action.channel = detected?.channel ?? 'pg';
            action.model = detected && supported.includes(detected.model) ? detected.model : supported.includes('4a') ? '4a' : supported.includes('3.8') ? '3.8' : supported[0];
        }
        if (group === 'nsfw')
            action.value = value === 'on';
        if (group === 'dialogue') {
            const item = catalog.dialogue.find(x => x.key === value);
            action.enabled = !isOn(current.prompts, item.id);
        }
        if (group === 'story')
            action.enabled = !(value === 'heavy' ? (state.heavy ?? isOn(current.prompts, catalog.story[1].id)) : isOn(current.prompts, catalog.story[0].id));
        if (group === 'story' && value === 'heavy' && action.enabled && (state.nsfw || !state.model || ['3.1', '3.8'].includes(state.model)))
            throw Error('重量方案需要先选择 G4 模型并关闭 NSFW');
        const preview = current.prompts.map(p => ({ ...p }));
        const applyCurrent = (p) => {
            if (group !== 'recommendation') {
                const ids = applyAction(p, action);
                return optionMode ? [...new Set([...ids, ...switchPlotOptions(p, optionMode, savedOptions)])] : ids;
            }
            if (!cancel)
                return applyRecommendation(p, value, state.model ?? '', action.nsfw);
            let protectIce;
            if (value === 'deep' || value === 'beijing_light') {
                const meta = baiGroupingActive() ? currentMeta(current) : undefined;
                const disabled = new Set((meta?.groups ?? []).filter((g) => g.enabled === false).map((g) => g.id));
                const effective = p.map(prompt => ({ ...prompt, enabled: prompt.enabled && !disabled.has(meta?.prompts?.[prompt.id]?.groupId) }));
                protectIce = recommendationMatches(effective, value === 'deep' ? 'beijing_light' : 'deep', state.model ?? '', action.nsfw);
            }
            return cancelRecommendation(p, value, state.model ?? '', action.nsfw, protectIce);
        };
        const needed = applyCurrent(preview);
        if (group === 'recommendation' && !cancel && catalog.othercot.slice(3, 6).some(e => isOn(current.prompts, e.id)) && needed.some(id => [...catalog.g3cot, ...catalog.g4cot].some(e => e.id === id)))
            throw Error('请先回到推剧情默认配置，再使用需要普通 CoT 的方案');
        if ((group === 'model' || group === 'nsfw' || group === 'auto') && !(group === 'nsfw' ? action.value : action.nsfw)) {
            const chosen = group === 'model' ? value : group === 'auto' ? value.split('|')[1] : state.model;
            if (chosen && !['3.1', '3.8'].includes(chosen) && (state.heavy ?? isOn(current.prompts, catalog.story[1].id)))
                needed.push(catalog.story[1].id);
        }
        const metadata = (SillyTavern.chatCompletionSettings?.extensions?.baibaiToolkit?.presetPromptGroups ?? current.extensions?.baibaiToolkit?.presetPromptGroups);
        const groupIds = groupsToOpen(baiGroupingActive() ? metadata : undefined, needed);
        const findGroup = (id) => $('#completion_prompt_manager_list .bai-bai-preset-group').filter(function () { return String($(this).attr('data-preset-group-id')) === id; });
        for (const id of groupIds)
            if (!findGroup(id).find('.bai-bai-preset-group-enable-toggle').length)
                throw Error('柏宝箱分组暂时无法同步，请先打开酒馆预设面板后重试');
        const previousHeavy = state.heavy ?? isOn(current.prompts, catalog.story[1].id);
        await updatePresetWith('in_use', preset => { applyCurrent(preset.prompts); if ((group === 'model' || group === 'nsfw' || group === 'auto') && !(group === 'nsfw' ? action.value : action.nsfw)) {
            const chosen = group === 'model' ? value : group === 'auto' ? value.split('|')[1] : state.model;
            if (chosen && !['3.1', '3.8'].includes(chosen) && previousHeavy) {
                const p = preset.prompts.find(x => x.id === catalog.story[1].id);
                if (p)
                    p.enabled = true;
            }
        } return preset; });
        for (const id of groupIds) {
            const row = findGroup(id);
            if (row.hasClass('bai-bai-preset-group-powered-off'))
                row.find('.bai-bai-preset-group-enable-toggle')[0].click();
        }
        if (groupIds.length) {
            await new Promise(resolve => setTimeout(resolve, 50));
            if (groupIds.some(id => !findGroup(id).length || findGroup(id).hasClass('bai-bai-preset-group-powered-off')))
                throw Error('条目已更新，但柏宝箱分组未能开启，请手动检查分组供电');
        }
        if (group === 'initial') {
            state.channel = action.channel;
            state.model = action.model;
            state.nsfw = false;
            state.heavy = false;
        }
        if (group === 'special') {
            state.nsfw = false;
            if (value.startsWith('reset'))
                state.heavy = false;
        }
        if (group === 'channel')
            state.channel = value;
        if (group === 'model')
            state.model = value;
        if (group === 'auto') {
            const [channel, model] = value.split('|');
            state.channel = channel;
            state.model = model;
        }
        if (group === 'nsfw')
            state.nsfw = action.value;
        if (group === 'recommendation' && (value === 'white_light' || value === 'white_heavy'))
            state.heavy = value === 'white_heavy' && !cancel;
        if (group === 'story' && value === 'heavy')
            state.heavy = action.enabled;
        else if (group === 'model' || group === 'nsfw' || group === 'auto')
            state.heavy = previousHeavy;
        if (group === 'auto' && state.nsfw === undefined)
            state.nsfw = action.nsfw;
        if (optionMode === 'nsfw' && !wasNsfw)
            state.preNsfwOptions = savedOptions;
        if (optionMode === 'restore')
            delete state.preNsfwOptions;
        saveState(name, state);
        draw();
        $(`#${rootId} .wscz-message`).text(cancel ? '已取消' : '已应用');
        if (group === 'initial')
            toastr.success(`已应用初始配置：${action.channel === 'pg' ? 'PG' : 'Vertex'} · ${action.model} · 简中`, '万事成真');
        if (group === 'auto') {
            const [channel, model] = value.split('|');
            toastr.success(`已自动切换：${channel === 'pg' ? 'PG' : 'Vertex'} · ${model}`, '万事成真');
        }
        else if (group === 'special') {
            const message = $(`#${rootId} [data-group="special"][data-value="${value}"]`).first().text();
            toastr.success(`已应用：${message}`, '万事成真');
        }
        else if (group === 'routing') {
            const labels = { zero: '1. 零破甲方案', '7k': '2. 塞7k垃圾小说', '10k': '3. 塞10k小说', vichaps: '4. Vichaps 传说破甲', togg: '5. Togg 破甲' };
            toastr.success(`已应用：${labels[value] ?? '方案'}`, '万事成真');
        }
        else if (group === 'story')
            toastr.success(action.enabled ? `已开启${value === 'light' ? '轻度' : '重度'}防白给方案` : `已关闭${value === 'light' ? '轻度' : '重度'}防白给方案`, '万事成真');
        else if (group === 'recommendation') {
            const message = $(`#${rootId} [data-group="recommendation"][data-value="${value}"]`).first().text();
            toastr.success(`${cancel ? '已取消' : '已应用'}：${message}`, '万事成真');
        }
        const warnings = [...new Set(action.warnings)];
        if (warnings.length) {
            const message = warnings.join(' ');
            $(`#${rootId} .wscz-message`).text(message);
            toastr.warning(message, '万事成真');
        }
        return true;
    }
    catch (e) {
        const message = e instanceof Error ? e.message : '应用失败';
        console.error('[万事成真]', e);
        $(`#${rootId} .wscz-message`).text(message);
        if (group === 'auto' || group === 'initial')
            toastr.error(message, '万事成真：自动切换失败');
        else if (group === 'routing' || group === 'recommendation' || group === 'special')
            toastr.error(message, '万事成真：方案未应用');
    }
    finally {
        busy = false;
    }
}
async function applySavedPlan(id) {
    if (busy)
        return;
    busy = true;
    try {
        const name = getLoadedPresetName(), plan = savedPlans(name).find(p => p.id === id);
        if (!plan)
            throw Error('方案不存在');
        const current = getPreset('in_use'), meta = currentMeta(current), changes = prepareRestore(current.prompts, meta, plan.snapshot);
        const missingGroups = Object.keys(plan.snapshot.groups).length - Object.keys(changes.groups).length;
        const findGroup = (id) => $('#completion_prompt_manager_list .bai-bai-preset-group').filter(function () { return String($(this).attr('data-preset-group-id')) === id; });
        const pendingGroups = Object.entries(changes.groups).filter(([id, on]) => { const group = meta?.groups?.find((g) => String(g.id) === id); return (group?.enabled !== false) !== on; });
        const groupingActive = baiGroupingActive(), changesNeeded = groupingActive ? pendingGroups : [];
        for (const [id] of changesNeeded)
            if (!findGroup(id).find('.bai-bai-preset-group-enable-toggle').length)
                throw Error('无法同步柏宝箱分组，请打开酒馆预设面板后重试');
        await updatePresetWith('in_use', preset => { const checked = prepareRestore(preset.prompts, currentMeta(preset), plan.snapshot); for (const prompt of preset.prompts)
            if (Object.prototype.hasOwnProperty.call(checked.prompts, prompt.id))
                prompt.enabled = checked.prompts[prompt.id]; return preset; });
        for (const [id, on] of changesNeeded) {
            const row = findGroup(id);
            if (row.hasClass('bai-bai-preset-group-powered-off') === on)
                row.find('.bai-bai-preset-group-enable-toggle')[0].click();
        }
        if (changesNeeded.length) {
            await new Promise(resolve => setTimeout(resolve, 50));
            if (changesNeeded.some(([id, on]) => { const row = findGroup(id); return !row.length || row.hasClass('bai-bai-preset-group-powered-off') === on; }))
                throw Error('条目已恢复，但部分柏宝箱分组未同步，请检查分组供电');
        }
        const vars = getVariables({ type: 'script' });
        if (vars.wanshiStates)
            delete vars.wanshiStates[name];
        replaceVariables(vars, { type: 'script' });
        draw();
        rootMessage(missingGroups ? `方案已应用；${missingGroups} 个已删除的柏宝箱分组无法恢复，请检查条目。` : '方案已应用');
        toastr.success(`已应用：${plan.name}`, '万事成真');
        if (missingGroups)
            toastr.warning(`${missingGroups} 个已删除的柏宝箱分组无法恢复，请检查条目。`, '万事成真');
        if (!groupingActive && pendingGroups.length)
            toastr.warning('柏宝箱分组功能未运行，已恢复条目开关，分组状态未更改。', '万事成真');
    }
    catch (e) {
        const message = e instanceof Error ? e.message : '应用失败';
        rootMessage(message);
        toastr.error(message, '万事成真');
        console.error('[万事成真]', e);
    }
    finally {
        busy = false;
    }
}
function rootMessage(message) { $(`#${rootId} .wscz-message`).text(message); }
async function checkUpdate(interactive) {
    let installing = false;
    try {
        latest = await fetchUpdate(interactive);
        updateChecked = true;
        if ($(`#${rootId}.visible .wscz-panel`).length)
            draw();
        if (interactive) {
            const message = isNewer(latest.version, SCRIPT_VERSION) ? `万事成真配置助手 v${latest.version}\n适配预设：${latest.presetVersion}\n\n是否更新？你的方案会保留。` : `万事成真配置助手 v${SCRIPT_VERSION}\n适配预设：v${PRESET_VERSION}\n\n最新脚本：v${latest.version}\n适配预设：v${latest.presetVersion}`;
            if (isNewer(latest.version, SCRIPT_VERSION)) {
                if (window.parent.confirm(message)) {
                    installing = true;
                    await installUpdate(latest);
                }
            }
            else
                window.parent.alert(message);
        }
        return latest;
    }
    catch (e) {
        console.warn(installing ? '[万事成真] 脚本更新失败' : '[万事成真] 版本检查失败', e);
        if (interactive) {
            const detail = installing ? `更新失败：${e instanceof Error ? e.message : '未知错误'}` : '暂时无法检查更新，请稍后重试。';
            window.parent.alert(`万事成真配置助手 v${SCRIPT_VERSION}\n适配预设：v${PRESET_VERSION}\n\n${detail}`);
        }
        return null;
    }
}
async function installUpdate(manifest, canInstall = () => true) {
    const response = await fetch(`${RELEASE_BASE}releases/${manifest.version}.js`, { cache: 'no-store' });
    if (!response.ok)
        throw Error('下载失败');
    const content = await response.text();
    if (!content || content.length > 2_000_000)
        throw Error('更新文件无效');
    const hash = await sha256Hex(content);
    if (hash !== manifest.sha256)
        throw Error('更新校验失败，请稍后重试');
    if (!canInstall())
        return;
    const id = getScriptId(), types = ['global', 'preset', 'character'];
    const find = (nodes) => nodes.reduce((n, node) => n + (node.type === 'folder' ? find(node.scripts) : node.id === id ? 1 : 0), 0);
    const matches = [];
    for (const type of types) {
        try {
            const count = find(getScriptTrees({ type }));
            if (count > 1)
                throw Error('脚本标识重复');
            if (count === 1)
                matches.push(type);
        }
        catch (e) {
            if (e instanceof Error && e.message === '脚本标识重复')
                throw e;
        }
    }
    if (matches.length !== 1)
        throw Error('无法唯一定位脚本，未更新');
    if (!canInstall())
        return;
    updateScriptTreesWith(trees => replaceScriptContent(trees, id, content), { type: matches[0] });
    toastr.success(`脚本已更新至 v${manifest.version}（适配预设 ${manifest.presetVersion}），方案数据保留`, '万事成真');
}
function isWanshiPreset() {
    try {
        return isWanshiPrompts(getPreset('in_use').prompts);
    }
    catch {
        return false;
    }
}
async function setupFoundation() {
    if (!foundationEnabled() || !isWanshiPreset())
        return;
    const name = getLoadedPresetName(), format = reasoningFormatForPreset(name);
    const manager = SillyTavern.getPresetManager('reasoning');
    const changed = await ensureFoundation(manager, (name, value) => {
        const el = $(`#reasoning_${name}`);
        if (!el.length)
            throw Error(`找不到推理设置：${name}`);
        if (typeof value === 'boolean') {
            if (el.prop('checked') !== value) {
                el.prop('checked', value).trigger('change');
                return true;
            }
        }
        else if (Number(el.val()) !== value) {
            el.val(value).trigger('input');
            return true;
        }
        return false;
    }, () => foundationEnabled() && isWanshiPreset() && getLoadedPresetName() === name, format);
    if (changed)
        toastr.success(`已自动切换到 ${format} 推理格式`, '万事成真');
}
function init() {
    const style = `<style id="wscz-style">#${rootId}{display:none;position:fixed;top:0;left:0;width:100vw;height:100dvh;z-index:2147483000;pointer-events:none}#${rootId}.visible{display:block}#${rootId} *{box-sizing:border-box}#${rootId} .wscz-panel{position:fixed;left:50vw;top:50dvh;transform:translate(-50%,-50%);width:min(calc(100vw - 24px),460px);max-height:min(calc(100dvh - 24px),760px);display:flex;flex-direction:column;overflow:hidden;pointer-events:auto;background:var(--SmartThemeBlurTintColor,#24232a);color:var(--SmartThemeBodyColor,#eee);border:1px solid var(--SmartThemeBorderColor,#777);border-radius:12px;box-shadow:0 16px 60px #0008;font-family:inherit}#${rootId} .wscz-head{display:flex;align-items:center;justify-content:space-between;padding:20px 22px 14px;border-bottom:1px solid #8884;cursor:move;touch-action:none;user-select:none;flex-shrink:0}#${rootId} h2{font-size:20px;margin:0;font-weight:700}#${rootId} .wscz-close{font-size:28px;line-height:1;border:0;background:none;color:inherit;cursor:pointer}#${rootId} .wscz-content{padding:15px 22px 20px;overflow-y:auto;overscroll-behavior:contain;min-height:0;-webkit-overflow-scrolling:touch}#${rootId} section{padding:15px 0;border-bottom:1px solid #8883}#${rootId} section:last-of-type{border:0}#${rootId} h3{margin:0 0 10px;font-size:15px;font-weight:700}#${rootId} .wscz-subhead{margin-top:16px}#${rootId} summary{cursor:pointer;font-weight:700;font-size:15px;line-height:1.5}#${rootId} details[open] summary{margin-bottom:12px}#${rootId} .wscz-tabs{display:flex;gap:20px;border-bottom:1px solid #8884;margin-bottom:14px}#${rootId} .wscz-tab{border:0;border-bottom:2px solid transparent;background:transparent;color:inherit;padding:8px 2px;cursor:pointer;font:inherit}#${rootId} .wscz-tab.is-selected{border-color:var(--SmartThemeQuoteColor,#bc9d77);font-weight:700}#${rootId} .wscz-setting{display:flex;align-items:flex-start;gap:10px;padding:16px 0;line-height:1.5;cursor:pointer}#${rootId} .wscz-setting input{margin-top:4px}#${rootId} .wscz-entry-settings{padding:16px 0}#${rootId} .wscz-entry-choice{display:inline-flex;align-items:center;gap:6px;cursor:pointer}#${rootId} .wscz-setting-help-row{display:flex;align-items:center;gap:8px}#${rootId} .wscz-setting-help-row .wscz-setting{flex:1}#${rootId} .wscz-setting-help-row .wscz-help{flex-shrink:0}#${rootId} .wscz-add-row{display:flex;align-items:center;gap:8px;margin:16px 0}#${rootId} .wscz-add{border:1px solid #9998;background:transparent;color:inherit;border-radius:6px;padding:8px 13px;cursor:pointer;font:inherit}#${rootId} .wscz-plan{display:flex;align-items:center;gap:8px;border-bottom:1px solid #8883;padding:8px 0}#${rootId} .wscz-plan button{background:transparent;border:0;color:inherit;cursor:pointer;font:inherit;padding:8px}#${rootId} .wscz-plan-apply:not(.wscz-plan-tick){flex:1;text-align:left;overflow-wrap:anywhere}#${rootId} .wscz-version{font-size:11px;font-weight:400;opacity:.85;background:transparent;color:inherit;border:1px solid #9998;border-radius:5px;padding:4px 7px;cursor:pointer}#${rootId} .wscz-update.update-available{background:var(--SmartThemeQuoteColor,#d8b27b);color:#171717;border-color:transparent;font-weight:700}#${rootId} .wscz-export,#${rootId} .wscz-import{background:transparent;border:0;color:inherit;font:inherit;cursor:pointer;padding:8px}#${rootId} .wscz-empty{opacity:.65;padding:14px 0}#${rootId} [hidden]{display:none!important}#${rootId} .wscz-api{font-size:12px;opacity:.7;overflow-wrap:anywhere}#${rootId} .wscz-options{display:flex;flex-wrap:wrap;gap:8px}#${rootId} .wscz-option{background:transparent;border:1px solid #9998;color:inherit;border-radius:6px;padding:8px 13px;cursor:pointer;font:inherit;font-size:14px;min-height:38px}#${rootId} .wscz-option:hover{border-color:currentColor}#${rootId} .wscz-option.is-selected{background:var(--SmartThemeQuoteColor,#bc9d77);color:#171717;border-color:transparent;font-weight:700}#${rootId} .wscz-option:focus-visible,#${rootId} button:focus-visible{outline:2px solid currentColor;outline-offset:2px}#${rootId} .wscz-routing-details>summary,#${rootId} .wscz-story-details>summary,#${rootId} .wscz-rec-section h3{color:var(--SmartThemeQuoteColor,inherit)}#${rootId} .wscz-routing-details>summary,#${rootId} .wscz-story-details>summary{font-size:17px}#${rootId} .wscz-rec-section{padding-top:22px}#${rootId} .wscz-rec-section h3{font-size:16px;line-height:1.5;margin-bottom:14px}#${rootId} .wscz-rec-list{display:flex;flex-direction:column;gap:10px}#${rootId} .wscz-rec-inline{flex-direction:row;flex-wrap:wrap}#${rootId} .wscz-rec-inline .wscz-option{font-size:12px;padding:7px 8px}#${rootId} .wscz-rec-item{display:flex;align-items:center;gap:8px}#${rootId} .wscz-rec-item .wscz-option{flex:1;text-align:left}#${rootId} .wscz-route-link{text-align:center;text-decoration:none}#${rootId} .wscz-route-item{display:flex;align-items:center;gap:8px}#${rootId} .wscz-route-item .wscz-route-button{flex:1}#${rootId} .wscz-route h3{margin:0 0 8px}#${rootId} .wscz-route-notes{font-size:12px;opacity:.8;line-height:1.6;margin-bottom:14px}#${rootId} .wscz-route-flow{display:flex;flex-direction:column;align-items:stretch}#${rootId} .wscz-inline-help{font-size:12px;line-height:1.5;padding:8px 10px;color:var(--SmartThemeQuoteColor,inherit)}#${rootId} .wscz-route-tail{align-self:center;border:0;background:transparent;color:inherit;text-decoration:underline;font:inherit;font-size:12px;opacity:.8;cursor:pointer;padding:8px}#${rootId} .wscz-route-next{text-align:center;display:flex;flex-direction:column;line-height:1.2;padding:5px 0;opacity:.8}#${rootId} .wscz-route-next small{font-size:11px}#${rootId} .wscz-route-next span{font-size:19px}#${rootId} .wscz-incense-effect{position:fixed;left:50%;top:55%;z-index:2147483647;pointer-events:none;font-size:42px;animation:wscz-incense-rise 2s ease-out forwards}@keyframes wscz-incense-rise{from{transform:translate(-50%,0);opacity:1}to{transform:translate(-50%,-100px);opacity:0}}#${rootId} .wscz-question{margin:0 0 10px;font-size:14px}#${rootId} .wscz-help{border:1px solid currentColor;background:transparent;color:inherit;opacity:.7;border-radius:50%;width:19px;height:19px;padding:0;font-size:12px;cursor:pointer}#${rootId} .wscz-message{font-size:13px;overflow-wrap:anywhere;color:var(--SmartThemeQuoteColor,#e4bb88);overflow-wrap:anywhere}</style>`;
    $('head').append(style);
    $('body').append(`<div id="${rootId}"><div class="wscz-panel" role="dialog" aria-label="万事成真配置"></div></div>`);
    $('head').append(`<style id="wscz-float-style">#wscz-float{position:fixed;right:12px;top:40%;z-index:2147482999;width:40px;height:40px;display:flex;align-items:center;justify-content:center;appearance:none!important;border:0!important;background:transparent!important;box-shadow:none!important;font-size:22px;cursor:pointer;touch-action:none;user-select:none;padding:0}#wscz-float[hidden]{display:none!important}</style>`);
    $('body').append(`<button id="wscz-float" type="button" aria-label="打开万事成真">🥤</button>`);
    const entry = $('<div class="list-group-item flex-container flexGap5 interactable" id="wscz-entry"><i class="fa-solid fa-wand-magic-sparkles"></i><span>万事成真</span></div>');
    const openPanel = () => { console.info('[万事成真诊断] 已收到入口点击'); const overlay = $(`#${rootId}`); const dialog = overlay.find('.wscz-panel'); dialog.css({ left: '50vw', top: '50dvh', transform: 'translate(-50%, -50%)' }); overlay.addClass('visible'); try {
        draw();
        const element = dialog[0];
        const rect = element.getBoundingClientRect();
        const view = window.parent;
        const computed = view.getComputedStyle(element);
        console.info('[万事成真诊断] 窗口状态', JSON.stringify({ width: Math.round(rect.width), height: Math.round(rect.height), left: Math.round(rect.left), top: Math.round(rect.top), viewportWidth: view.innerWidth, viewportHeight: view.innerHeight, display: computed.display, visibility: computed.visibility }));
        if (!updateChecked)
            void checkUpdate(false);
    }
    catch (e) {
        const message = e instanceof Error ? e.message : '未知错误';
        dialog.empty().append($('<header class="wscz-head"><h2>万事成真</h2><button type="button" class="wscz-close" aria-label="关闭">×</button></header>')).append($('<div class="wscz-content"></div>').text(`无法读取当前预设：${message}`));
        console.error('[万事成真]', e);
    } };
    entry.on('click', event => { event.stopPropagation(); $('body').trigger('click'); openPanel(); });
    $('#extensionsMenu').append(entry);
    console.info('[万事成真诊断] 脚本已加载，版本 0.5.37');
    let lastApiKey = '';
    const checkApi = async () => {
        try {
            if (busy)
                return;
            const name = getLoadedPresetName(), info = apiInfo(), found = detectApi(info.source, info.model);
            const key = JSON.stringify([name, info.source, info.model]);
            if (key === lastApiKey)
                return;
            if (!found) {
                lastApiKey = key;
                return;
            }
            const preset = getPreset('in_use');
            if (!isWanshiPrompts(preset.prompts)) {
                lastApiKey = key;
                return;
            }
            if (!availableModels(preset.prompts).includes(found.model)) {
                lastApiKey = key;
                toastr.warning(`当前预设不支持 ${found.model} 模型，未自动切换。`, '万事成真');
                return;
            }
            const state = stateFor(name);
            if (state.channel !== found.channel || state.model !== found.model) {
                const applied = await act('auto', `${found.channel}|${found.model}`);
                if (!applied)
                    return;
            }
            lastApiKey = key;
        }
        catch (e) {
            console.warn('[万事成真] 自动识别失败', e);
        }
    };
    let pendingCheck;
    const scheduleCheck = () => { if (pendingCheck)
        clearTimeout(pendingCheck); pendingCheck = setTimeout(async () => { if (busy) {
        scheduleCheck();
        return;
    } try {
        const vars = getVariables({ type: 'script' });
        if (vars.wanshiInitialSetup === true && isWanshiPreset()) {
            const ok = await act('initial', '');
            if (ok) {
                const latestVars = getVariables({ type: 'script' });
                delete latestVars.wanshiInitialSetup;
                replaceVariables(latestVars, { type: 'script' });
            }
            else
                return;
        }
        await checkApi();
    }
    catch (e) {
        console.warn('[万事成真] 初始化失败', e);
    } }, 300); };
    let foundationTimer, foundationBusy = false;
    const scheduleFoundation = () => { if (foundationTimer)
        clearTimeout(foundationTimer); foundationTimer = setTimeout(async () => { if (foundationBusy) {
        scheduleFoundation();
        return;
    } foundationBusy = true; try {
        await setupFoundation();
    }
    catch (e) {
        console.error('[万事成真] 推理格式设置失败', e);
        toastr.warning(e instanceof Error ? e.message : '无法设置推理格式', '万事成真');
    }
    finally {
        foundationBusy = false;
    } }, 500); };
    let updateTimer, updateGeneration = 0, activeUpdatePreset = '';
    const scheduleUpdateNotice = () => {
        if (updateTimer)
            clearTimeout(updateTimer);
        updateTimer = setTimeout(async () => {
            const name = getLoadedPresetName();
            if (!isWanshiPreset()) {
                activeUpdatePreset = '';
                updateGeneration++;
                return;
            }
            if (activeUpdatePreset === name)
                return;
            activeUpdatePreset = name;
            const generation = ++updateGeneration;
            const version = await checkUpdate(false);
            if (version && generation === updateGeneration && getLoadedPresetName() === name && isWanshiPreset() && isNewer(version.version, SCRIPT_VERSION)) {
                if (autoUpdateEnabled())
                    try {
                        await installUpdate(version, () => generation === updateGeneration && getLoadedPresetName() === name && isWanshiPreset() && autoUpdateEnabled());
                    }
                    catch (e) {
                        console.warn('[万事成真] 自动更新失败', e);
                        toastr.warning('自动更新失败，可点击版本号重试。', '万事成真');
                    }
                else
                    toastr.info(`脚本有新版本 v${version.version}（适配预设 ${version.presetVersion}），打开万事成真并点击版本号即可选择更新。`, '万事成真');
            }
        }, 500);
    };
    const updateListeners = [tavern_events.OAI_PRESET_CHANGED_AFTER, tavern_events.SETTINGS_LOADED_AFTER].map(event => eventOn(event, scheduleUpdateNotice));
    scheduleUpdateNotice();
    if (tavern_events.OAI_PRESET_EXPORT_READY) {
        const exportListener = eventOn(tavern_events.OAI_PRESET_EXPORT_READY, (preset) => { try {
            if (isWanshiPreset())
                syncPresetScriptForExport(preset, getScriptTrees({ type: 'preset' }), getScriptId());
        }
        catch (e) {
            console.warn('[万事成真] 导出时同步脚本失败', e);
            toastr.warning('导出时未能同步当前脚本，请检查预设内脚本版本。', '万事成真');
        } });
        $(window).on('pagehide', () => exportListener.stop());
    }
    $(window).on('pagehide', () => { if (updateTimer)
        clearTimeout(updateTimer); updateGeneration++; updateListeners.forEach(listener => listener.stop()); });
    const foundationListeners = [tavern_events.OAI_PRESET_CHANGED_AFTER, tavern_events.SETTINGS_LOADED_AFTER].map(event => eventOn(event, scheduleFoundation));
    scheduleFoundation();
    $(window).on('pagehide', () => { if (foundationTimer)
        clearTimeout(foundationTimer); foundationListeners.forEach(listener => listener.stop()); });
    const listeners = [tavern_events.CHATCOMPLETION_SOURCE_CHANGED, tavern_events.CHATCOMPLETION_MODEL_CHANGED, tavern_events.OAI_PRESET_CHANGED_AFTER, tavern_events.SETTINGS_LOADED_AFTER].map(event => eventOn(event, scheduleCheck));
    scheduleCheck();
    let lastPuppy, puppyBusy = false;
    const puppyTimer = setInterval(async () => { try {
        if (busy || puppyBusy || !isWanshiPreset())
            return;
        const state = stateFor(getLoadedPresetName());
        if (!['pg', 'vertex'].includes(state.channel ?? '') || state.model !== '4n') {
            lastPuppy = undefined;
            return;
        }
        const active = puppyActive();
        if (lastPuppy === active)
            return;
        if (lastPuppy === undefined && !active) {
            lastPuppy = false;
            return;
        }
        puppyBusy = true;
        const ok = await act('puppy', active ? 'on' : 'off');
        if (ok) {
            lastPuppy = active;
            toastr.success(active ? '已根据 Puppy ThinkLess 切换短尾部并关闭 Caveman' : '已恢复 4n 尾部和 Caveman', '万事成真');
        }
    }
    catch (e) {
        console.warn('[万事成真] Puppy ThinkLess 联动失败', e);
    }
    finally {
        puppyBusy = false;
    } }, 2000);
    $(window).on('pagehide', () => clearInterval(puppyTimer));
    $(window).on('pagehide', () => { if (pendingCheck)
        clearTimeout(pendingCheck); listeners.forEach(listener => listener.stop()); });
    const floating = $('#wscz-float'), ball = floating[0];
    renderFloatAppearance();
    let qrReady = false;
    const syncFloating = () => { const mode = entryMode(); floating.prop('hidden', mode !== 'floating'); entry.toggle(mode === 'magic' || (mode === 'quick_reply' && !qrReady)); };
    syncFloating();
    const qrListener = eventOn(QR_EVENT, () => { if (entryMode() === 'quick_reply')
        openPanel(); });
    const restoreQr = async () => { if (entryMode() !== 'quick_reply')
        return; try {
        await enableQuickReply(window.parent.quickReplyApi);
        if (entryMode() === 'quick_reply') {
            qrReady = true;
            syncFloating();
        }
    }
    catch (e) {
        console.warn('[万事成真] 快捷回复入口不可用，保留魔法棒入口', e);
    } };
    const qrTimer = setTimeout(() => void restoreQr(), 500);
    const qrSettingsListener = eventOn(tavern_events.SETTINGS_LOADED_AFTER, () => void restoreQr());
    $(window).on('pagehide', () => { clearTimeout(qrTimer); qrListener.stop(); qrSettingsListener.stop(); });
    const clampBall = () => { if (ball.hidden)
        return; const rect = ball.getBoundingClientRect(); const x = Math.max(0, Math.min(rect.left, Math.max(0, window.parent.innerWidth - rect.width))); const y = Math.max(0, Math.min(rect.top, Math.max(0, window.parent.innerHeight - rect.height))); ball.style.left = `${x}px`; ball.style.top = `${y}px`; ball.style.right = 'auto'; };
    const storedBall = getVariables({ type: 'script' }).floatingPosition;
    if (storedBall && Number.isFinite(storedBall.x) && Number.isFinite(storedBall.y)) {
        ball.style.left = `${storedBall.x}px`;
        ball.style.top = `${storedBall.y}px`;
        ball.style.right = 'auto';
        clampBall();
    }
    let ballDrag = null, ignoreBallClick = false;
    floating.on('pointerdown', function (event) { const e = event.originalEvent; const r = ball.getBoundingClientRect(); ballDrag = { x: e.clientX, y: e.clientY, left: r.left, top: r.top, moved: false }; ball.setPointerCapture(e.pointerId); });
    floating.on('pointermove', function (event) { if (!ballDrag)
        return; const e = event.originalEvent, dx = e.clientX - ballDrag.x, dy = e.clientY - ballDrag.y; if (Math.hypot(dx, dy) > 6)
        ballDrag.moved = true; if (ballDrag.moved) {
        ball.style.left = `${ballDrag.left + dx}px`;
        ball.style.top = `${ballDrag.top + dy}px`;
        ball.style.right = 'auto';
        clampBall();
    } });
    floating.on('pointerup pointercancel', function (event) { if (!ballDrag)
        return; const e = event.originalEvent, moved = ballDrag.moved; ballDrag = null; if (ball.hasPointerCapture(e.pointerId))
        ball.releasePointerCapture(e.pointerId); if (moved) {
        ignoreBallClick = true;
        const r = ball.getBoundingClientRect(), vars = getVariables({ type: 'script' });
        vars.floatingPosition = { x: r.left, y: r.top };
        replaceVariables(vars, { type: 'script' });
        setTimeout(() => { ignoreBallClick = false; }, 300);
    } });
    floating.on('click', event => { event.stopPropagation(); if (ignoreBallClick)
        return; openPanel(); });
    window.parent.addEventListener('resize', clampBall);
    $(window).on('pagehide', () => window.parent.removeEventListener('resize', clampBall));
    const root = $(`#${rootId}`);
    root.on('click', '.wscz-close', () => root.removeClass('visible'));
    const panel = root.find('.wscz-panel')[0];
    const host = window.parent;
    const clampPanel = () => { if (!panel.style.left || panel.style.left === '50vw')
        return; const w = host.innerWidth, h = host.innerHeight; const rect = panel.getBoundingClientRect(); panel.style.left = `${Math.max(0, Math.min(rect.left, Math.max(0, w - rect.width)))}px`; panel.style.top = `${Math.max(0, Math.min(rect.top, Math.max(0, h - rect.height)))}px`; };
    let drag = null;
    root.on('pointerdown', '.wscz-head', function (event) { const e = event.originalEvent; if (e.target.closest('button'))
        return; const rect = panel.getBoundingClientRect(); panel.style.transform = 'none'; panel.style.left = `${rect.left}px`; panel.style.top = `${rect.top}px`; drag = { x: e.clientX, y: e.clientY, left: rect.left, top: rect.top }; this.setPointerCapture(e.pointerId); e.preventDefault(); });
    root.on('pointermove', '.wscz-head', function (event) { if (!drag)
        return; const e = event.originalEvent; panel.style.left = `${drag.left + e.clientX - drag.x}px`; panel.style.top = `${drag.top + e.clientY - drag.y}px`; clampPanel(); });
    root.on('pointerup pointercancel lostpointercapture', '.wscz-head', () => { drag = null; });
    host.addEventListener('resize', clampPanel);
    $(window).on('pagehide', () => host.removeEventListener('resize', clampPanel));
    root.on('click', '.wscz-export', () => { try {
        const vars = getVariables({ type: 'script' });
        const payload = { format: 'wanshi-plans', version: 1, presets: vars.wanshiPlans ?? {} };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = host.document.createElement('a');
        a.href = url;
        a.download = '万事成真-我的方案.json';
        host.document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        rootMessage('方案已导出');
    }
    catch (e) {
        toastr.error(e instanceof Error ? e.message : '导出失败');
    } });
    root.on('click', '.wscz-import', () => { root.find('.wscz-file')[0].click(); });
    root.on('click', '.wscz-float-emoji', () => { const value = host.prompt('输入一个 Emoji', readFloatAppearance().kind === 'emoji' ? readFloatAppearance().value : '🥤'); if (value === null)
        return; const emoji = value.trim(); if (!emoji || emoji.length > 32 || !/\p{Extended_Pictographic}/u.test(emoji) || /\s/u.test(emoji)) {
        toastr.warning('请输入一个 Emoji');
        return;
    } try {
        host.localStorage.setItem(FLOAT_APPEARANCE_KEY, JSON.stringify({ kind: 'emoji', value: emoji }));
        renderFloatAppearance();
        toastr.success('悬浮球外观已保存', '万事成真');
    }
    catch {
        toastr.error('浏览器存储空间不足或不可用', '万事成真');
    } });
    root.on('click', '.wscz-float-reset', () => { try {
        host.localStorage.removeItem(FLOAT_APPEARANCE_KEY);
        renderFloatAppearance();
        toastr.success('已恢复默认悬浮球', '万事成真');
    }
    catch {
        toastr.error('无法访问浏览器存储', '万事成真');
    } });
    root.on('click', '.wscz-float-image', () => { root.find('.wscz-float-file')[0].click(); });
    root.on('change', '.wscz-float-file', async function () { const input = this, file = input.files?.[0]; input.value = ''; if (!file)
        return; try {
        if (!['image/png', 'image/webp'].includes(file.type))
            throw Error('请选择 PNG 或 WebP 图片');
        if (file.size > FLOAT_IMAGE_LIMIT)
            throw Error('图片不能超过 1 MB');
        const data = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onerror = () => reject(Error('无法读取图片')); reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(Error('无法读取图片')); reader.readAsDataURL(file); });
        await new Promise((resolve, reject) => { const img = new Image(); img.onload = () => img.naturalWidth <= 4096 && img.naturalHeight <= 4096 ? resolve() : reject(Error('图片尺寸不能超过 4096 × 4096')); img.onerror = () => reject(Error('图片无法打开')); img.src = data; });
        try {
            host.localStorage.setItem(FLOAT_APPEARANCE_KEY, JSON.stringify({ kind: 'image', value: data }));
        }
        catch {
            throw Error('浏览器存储空间不足或不可用，请尝试更小的图片');
        }
        renderFloatAppearance();
        toastr.success('悬浮球外观已保存', '万事成真');
    }
    catch (e) {
        toastr.error(e instanceof Error ? e.message : '图片保存失败', '万事成真');
    } });
    root.on('change', '.wscz-file', async function () { const input = this, file = input.files?.[0]; input.value = ''; if (!file)
        return; try {
        if (file.size > 5 * 1024 * 1024)
            throw Error('备份文件超过 5MB');
        const backup = validateBackup(JSON.parse(await file.text()));
        const count = Object.values(backup).reduce((n, plans) => n + plans.length, 0);
        if (!host.confirm(`导入 ${count} 个方案？现有方案会保留。`))
            return;
        const all = getVariables({ type: 'script' });
        const merged = { ...(all.wanshiPlans ?? {}) };
        for (const [name, plans] of Object.entries(backup)) {
            const existing = Array.isArray(merged[name]) ? merged[name] : [];
            merged[name] = [...existing, ...plans.map(plan => ({ ...plan, id: SillyTavern.uuidv4() }))];
        }
        all.wanshiPlans = merged;
        replaceVariables(all, { type: 'script' });
        draw();
        rootMessage(`已导入 ${count} 个方案`);
    }
    catch (e) {
        toastr.error(e instanceof Error ? e.message : '导入失败');
    } });
    let entryBusy = false;
    root.on('change', 'input[name="wscz-entry-mode"]', async function () { if (entryBusy)
        return; entryBusy = true; const next = String($(this).val()), previous = entryMode(); try {
        const api = window.parent.quickReplyApi;
        if (next === 'quick_reply')
            await enableQuickReply(api);
        else if (previous === 'quick_reply')
            disableQuickReply(api);
        const vars = getVariables({ type: 'script' });
        vars.entryMode = next;
        vars.floatingDisabled = next === 'magic';
        replaceVariables(vars, { type: 'script' });
        qrReady = next === 'quick_reply';
        syncFloating();
        rootMessage(next === 'quick_reply' ? '已切换到快捷回复' : next === 'magic' ? '已切换到魔法棒' : '已切换到悬浮球');
    }
    catch (e) {
        toastr.warning(e instanceof Error ? e.message : '无法切换入口');
        draw();
    }
    finally {
        entryBusy = false;
    } });
    root.on('change', '.wscz-extras-toggle', function () { const vars = getVariables({ type: 'script' }); vars.modelExtras = !!$(this).prop('checked'); replaceVariables(vars, { type: 'script' }); rootMessage(vars.modelExtras ? '已开启推荐搭配' : '已关闭推荐搭配'); });
    root.on('change', '.wscz-auto-update-toggle', function () { const vars = getVariables({ type: 'script' }); vars.autoUpdate = !!$(this).prop('checked'); replaceVariables(vars, { type: 'script' }); rootMessage(vars.autoUpdate ? '已开启自动更新' : '已关闭自动更新'); if (vars.autoUpdate) {
        activeUpdatePreset = '';
        scheduleUpdateNotice();
    } });
    root.on('change', '.wscz-foundation-toggle', function () { const enabled = !!$(this).prop('checked'); const vars = getVariables({ type: 'script' }); vars.foundationAuto = enabled; replaceVariables(vars, { type: 'script' }); rootMessage(enabled ? '已开启自动切换' : '已关闭自动切换'); if (enabled)
        scheduleFoundation(); });
    root.on('click', '.wscz-update', () => { void checkUpdate(true); });
    root.on('click', '[data-tab]', function () { const tab = String($(this).data('tab')); activeTab = tab === 'mine' ? 'mine' : tab === 'advanced' ? 'advanced' : 'wanshi'; draw(); });
    root.on('click', '.wscz-add', () => { try {
        const name = getLoadedPresetName();
        const input = host.prompt('方案名称');
        if (input === null)
            return;
        const title = input.trim();
        if (!title) {
            toastr.warning('请输入方案名称');
            return;
        }
        const preset = getPreset('in_use');
        const plans = savedPlans(name);
        plans.push({ id: SillyTavern.uuidv4(), name: title, snapshot: captureSnapshot(preset.prompts, currentMeta(preset)) });
        storePlans(name, plans);
        draw();
        root.find('.wscz-message').text('方案已保存');
    }
    catch (e) {
        toastr.error(e instanceof Error ? e.message : '保存失败');
    } });
    root.on('click', '.wscz-plan-save', function () { try {
        const name = getLoadedPresetName(), plans = savedPlans(name), id = String($(this).attr('data-plan-id')), plan = plans.find(p => p.id === id);
        if (!plan)
            return;
        if (!host.confirm(`确定用当前预设覆盖「${plan.name}」吗？`))
            return;
        const preset = getPreset('in_use');
        plan.snapshot = captureSnapshot(preset.prompts, currentMeta(preset));
        storePlans(name, plans);
        draw();
        root.find('.wscz-message').text('方案已覆盖');
    }
    catch (e) {
        toastr.error(e instanceof Error ? e.message : '覆盖失败');
    } });
    root.on('click', '.wscz-plan-delete', function () { const name = getLoadedPresetName(), plans = savedPlans(name), id = String($(this).attr('data-plan-id')), plan = plans.find(p => p.id === id); if (!plan || !host.confirm(`确定删除「${plan.name}」吗？`))
        return; storePlans(name, plans.filter(p => p.id !== id)); draw(); root.find('.wscz-message').text('方案已删除'); });
    root.on('click', '.wscz-plan-apply', function () { const id = String($(this).attr('data-plan-id')); void applySavedPlan(id); });
    root.on('click', '.wscz-incense', () => { const effect = $('<div class="wscz-incense-effect" aria-hidden="true">🪔🙏</div>').appendTo(root.find('.wscz-panel')); setTimeout(() => effect.remove(), 2000); toastr.info('别的也没什么可求，只求不再路由，让我能安安稳稳玩airp，那便是天大的福气'); });
    root.on('click', '.wscz-option[data-group]', function () { const group = String($(this).data('group')); void act(group, String($(this).data('value')), group === 'recommendation' && $(this).attr('aria-pressed') === 'true'); });
    root.on('click', '.wscz-help', function () { const msg = String($(this).data('help')); const row = $(this).closest('.wscz-route-item,.wscz-rec-item,.wscz-setting-help-row'); if (row.length) {
        const old = row.next('.wscz-inline-help');
        if (old.length) {
            old.remove();
            return;
        }
        row.after($('<div class="wscz-inline-help"></div>').text(msg));
        return;
    } const area = root.find('.wscz-message'); area.text(area.text() === msg ? '' : msg); });
    $(window).on('pagehide', () => { $('#wscz-entry,#wscz-style,#wscz-float,#wscz-float-style').remove(); root.remove(); });
}
$(() => { errorCatched(init)(); });

/******/ })()
;