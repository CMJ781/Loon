/**
 * 3HK-Rule.js —— 配合 3HK.js v2.9（P12 DIRECT_VIA_RULE）使用的 rule 脚本
 *
 * 3HK.js 判定为 direct 时保持 rule 模式，并把 $persistentStore 键
 * smart_route_direct_flag 写为 '1'；本脚本读取该标记：
 *   '1'  → matched: true  （SCRIPT,3HK-Direct,DIRECT 命中，流量直连）
 *   其它 → matched: false （继续匹配后续规则，正常分流）
 *
 * 规则需放在广告拦截规则之后：广告先被 REJECT，其余流量才轮到本规则直连。
 * 该脚本运行在连接热路径上，只做一次同步读取，不发请求、不打日志。
 */
var flag = null;
try { flag = $persistentStore.read('smart_route_direct_flag'); } catch (e) { flag = null; }
$done({ matched: flag === '1' });
