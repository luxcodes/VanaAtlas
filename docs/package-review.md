# Package review

See the [dependency review](dependency-review.md) for additional aliases, source scans and classification flags. The original 280 names without server-provided links are tracked by platform. A successful trial verifies archive contents and filesystem operations only. No game client or downloaded code ran. See the Addon catalog for exact mappings and policy details.

## Progress by name

| Status | Names |
|---|---:|
| Layout tested | 143 |
| Needs review | 106 |
| Docs only | 5 |
| No source | 26 |

Each name counts once. Tested names may still need review on another platform. Legacy entries require an Ashita v4 match. Native entries need interface or executable checks. Documentation links only identify launcher components. Standalone programs are outside addon installation.

## Candidate links requiring review

| Name | Platform | Review type | Candidate | Open question |
|---|---|---|---|---|
| addon_manager | Windower | Review | [Icydeath/ffxi-addon-manager](https://github.com/Icydeath/ffxi-addon-manager) | Contains a second ZIP for a configuration tool. Review dependencies and exclude the nested archive. |
| Antiemote | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/tree/874285771a996c4205e3b8692d9e25965ad35628/addons/antiemote) | Only a v3 implementation confirmed here. Find a maintained Ashita v4 port before mapping files. |
| Ashitacast | Ashita | Native | [ThornyFFXI/Ashitacast](https://github.com/ThornyFFXI/Ashitacast) | Check the legacy interface. Keep separate from LegacyAC and LuAshitacast. |
| Audible | Ashita | Review | [ThornyFFXI/Audible](https://github.com/ThornyFFXI/Audible) | Maintainer reports incomplete Ashita support and limited Windower testing. Confirm the fork and trigger files. |
| Audible | Windower | Review | [ThornyFFXI/Audible](https://github.com/ThornyFFXI/Audible) | Maintainer reports incomplete Ashita support and limited Windower testing. Confirm the fork and trigger files. |
| Balloon | Ashita | Review | [onimitch/ffxi-balloon-ashitav4](https://github.com/onimitch/ffxi-balloon-ashitav4) | Unbound credits this maintainer. Confirm the launcher revision and dependencies. |
| Balloon Story Addon | Windower | Review | [StarlitGhost/Balloon](https://github.com/StarlitGhost/Balloon) | Balloon is a dialogue overlay. Confirm whether the Story listing refers to this fork. |
| barfiller2 | Windower | Review | [db-gh01/barfiller2](https://github.com/db-gh01/barfiller2) | The entry point is barfiller2.lua but its declared addon name is BarFiller. Verify folder naming and avoid reusing the original settings. |
| Binder | Windower | Documentation | [Windower/docs](https://github.com/Windower/docs/blob/1daa6b8d8b247212f02c2b5da0987c472a58fd53/_pages/plugins/binder.md) | Official plugin documentation only. Check launcher distribution and whether a public source repository exists. |
| BitsXP | Windower | Review | [PasiXI/Bitsxp](https://github.com/PasiXI/Bitsxp) | BitsXP entry point present. Confirm this distribution rather than the similarly named BitsXP2. |
| BitsXP | Windower | Review | [bitvalues/BitsXP](https://github.com/bitvalues/BitsXP) | Current files are named BitsXP2. Confirm whether that version is covered. |
| BoxHelper | Ashita | Review | [GetAwayCoxn/Ashita-v4-Addons](https://github.com/GetAwayCoxn/Ashita-v4-Addons/blob/af4acb4282c84780f9fbc3be25cefc05781340fd/addons/boxhelper/boxhelper.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| CastDelay | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/castdelay/castdelay.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Chains | Ashita | Review | [NerfOnline/Chains](https://github.com/NerfOnline/Chains/releases/tag/v0.86) | Unbound names the Phoenix build. Confirm the intended server asset for each listing. |
| Chains (Sippius) | Ashita | Review | [Sippius/Ashita-v4-addons](https://github.com/Sippius/Ashita-v4-addons/tree/992098123ad511f59c8e34fcbede7149046b6e74/chains) | Author and directory match. Check dependencies and Phoenix rules. |
| Chaintimer | Ashita | Legacy | [poroburu/addons](https://github.com/poroburu/addons/tree/68d3f0a3298bb0bd9b74d971879c8d3df9f9171f/chaintimer) | Uses the Ashita v3 API or identifies itself as v3. Confirm whether a v4 implementation exists. |
| charmed | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/charmed/charmed.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| ChatMan | Windower | Review | [Ivaar/Windower-addons](https://github.com/Ivaar/Windower-addons/blob/6596d4958b2d3a3f780c53c6480ccfc5bcf9ceca/ChatMan/ChatMan.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Chronicle | Windower | Native | [jintawk/ffxi-chronicle](https://github.com/jintawk/ffxi-chronicle) | The project contains a native DLL. Check the release dependencies before accepting a Lua mapping. |
| Claimbar | Ashita | Legacy | [PanupatC/ClaimBar](https://github.com/PanupatC/ClaimBar) | Uses the Ashita v3 API or identifies itself as v3. Confirm whether a v4 implementation exists. |
| clickfind | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/clickfind/clickfind.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| ConsolidatedUI | Ashita | Review | [johan-sorman/ConsolidatedUI](https://github.com/johan-sorman/ConsolidatedUI/tree/2b56aae01b011d566d4454c7740fc36158d335c2/consolidatedui) | Historical fork in the XIUI project family. Confirm the exact Phoenix package before linking it to HXUI. |
| Cor Tracker | Ashita | Legacy | [heavybootsxi/CorTracker](https://github.com/heavybootsxi/CorTracker/tree/4621f3a2f7e069e05b6d65a12fde4b8f41298f4b/CorTracker) | The Eden build uses the legacy ashita.register_event API. Confirm a v4 port for this server. |
| CSVConverter | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/csvconverter/csvconverter.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Customhud | Ashita | Legacy | [Syllendel/CustomHUD](https://github.com/Syllendel/CustomHUD) | Uses the Ashita v3 API or identifies itself as v3. Confirm whether a v4 implementation exists. |
| DashCam | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/blob/874285771a996c4205e3b8692d9e25965ad35628/plugins/DashCam.dll) | Legacy native binary. Do not deploy it to an Ashita v4 installation. |
| Debuff Tracker | Ashita | Legacy | [ProjectTako/ffxi-addons](https://github.com/ProjectTako/ffxi-addons/tree/712ff00ea2bd6a577232c6ed3ab728ecfde064f6/debuff-tracker) | Uses the Ashita v3 API or identifies itself as v3. Confirm whether a v4 implementation exists. |
| DelayMeNot | Windower | Documentation | [Windower/docs](https://github.com/Windower/docs/blob/1daa6b8d8b247212f02c2b5da0987c472a58fd53/_pages/plugins/delaymenot.md) | Official plugin documentation only. Check launcher distribution and whether a public source repository exists. |
| DelayMeNot | Windower | Review | [Windower/packages](https://github.com/Windower/packages/tree/756138eaf493320739a0eee7849164c4deb343a7/addons/delay_me_not) | This package uses a different manifest format. Confirm the intended generation and whether it replaces the launcher plugin. |
| DiscordRPC | Ashita | Native | [Xenonsmurf/Ashita-4-Plugins-and-Addons](https://github.com/Xenonsmurf/Ashita-4-Plugins-and-Addons/tree/ba5ceb15d6da406bbb2556b7021ab8ae74d1b6dc/DiscordRPC) | Multiple DLLs by interface. Check the matching Ashita API and external integration. |
| DressMe | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/blob/874285771a996c4205e3b8692d9e25965ad35628/plugins/DressMe.dll) | Legacy native binary. Do not deploy it to an Ashita v4 installation. |
| Drop | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/Drop/drop.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Duration | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/blob/874285771a996c4205e3b8692d9e25965ad35628/plugins/Duration.dll) | Legacy native binary. Do not deploy it to an Ashita v4 installation. |
| EnemyBar2 | Windower | Review | [AkadenTK/enemybar2](https://github.com/AkadenTK/enemybar2) | Confirm fork and how to disable distance for Phoenix. |
| EnemyBuffs | Ashita | Legacy | [PanupatC/EnemyBuffs](https://github.com/PanupatC/EnemyBuffs) | Uses the Ashita v3 API or identifies itself as v3. Confirm whether a v4 implementation exists. |
| EnumMaker | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/enummaker/enummaker.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| export_items | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/export_items/export_items.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| FFXIChatlogMemloc | Standalone | Standalone | [poroburu/FFXIChatlogMemloc](https://github.com/poroburu/FFXIChatlogMemloc) | Standalone executable. Check server-specific release and purpose separately. |
| Ffxidb | Windower | Documentation | [Windower/docs](https://github.com/Windower/docs/blob/1daa6b8d8b247212f02c2b5da0987c472a58fd53/_pages/plugins/ffxidb.md) | Official plugin documentation only. Check launcher distribution and whether a public source repository exists. |
| ffxifeesh | Windower | Review | [GremVT/ffxifeesh](https://github.com/GremVT/ffxifeesh) | Single feesh.lua file. Confirm loading method and intended distribution. |
| FishingCrashFix | Windower | Documentation | [Windower/docs](https://github.com/Windower/docs/blob/1daa6b8d8b247212f02c2b5da0987c472a58fd53/_pages/plugins/fishingcrashfix.md) | Official plugin documentation only. Check launcher distribution and whether a public source repository exists. |
| FishingInfo | Ashita | Review | [InnLumin/FishingInfo](https://github.com/InnLumin/FishingInfo) | Confirm runtime and supported build. |
| GearFinder | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/gearfinder/gearfinder.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| GearInfo | Windower | Review | [sebyg666/GearInfo](https://github.com/sebyg666/GearInfo/releases/tag/v1.7.2.9) | Latest release uses RAR. No ZIP recipe validated. |
| Gearlock | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/blob/874285771a996c4205e3b8692d9e25965ad35628/plugins/GearLock.dll) | Legacy native binary. Do not deploy it to an Ashita v4 installation. |
| GPS | Windower | Review | [garyfromwork/ffxi-windower](https://github.com/garyfromwork/ffxi-windower/blob/52d544ced4eedab8291da45dbc392c815da9ae97/GPS/GPS.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Greed | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/blob/874285771a996c4205e3b8692d9e25965ad35628/plugins/Greed.dll) | Legacy native binary. Do not deploy it to an Ashita v4 installation. |
| GroupToPool | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/grouptopool/grouptopool.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| GroupToSkill | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/grouptoskill/grouptoskill.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Hardwaremouse | Ashita | Native | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/blob/a8074265f9be39474d9a5a65c4994a3170b830cb/plugins/hardwaremouse.dll) | Native plugin distributed with the runtime. Check interface, ownership and update path. |
| HXIClam | Ashita | Review | [jimmy58663/hxiclam](https://github.com/jimmy58663/hxiclam) | Confirm the runtime and release supported on this server. |
| HXUI | Ashita | Native | [onimitch/HXUI](https://github.com/onimitch/HXUI/releases/tag/onimitch4) | Archive includes a native font DLL and a batch script. Check the legacy release against XIUI before use. |
| Ibar | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/tree/874285771a996c4205e3b8692d9e25965ad35628/addons/ibar) | Only a v3 implementation confirmed here. Find a maintained Ashita v4 port before mapping files. |
| infoBoxes | Windower | Review | [lorand-ffxi/addons](https://github.com/lorand-ffxi/addons/tree/4da93c761eec88660cd93ce5f4ee86c8304f2759/infoBoxes) | Requires lor/lor_utils outside the addon directory. Locate the dependency before installation. |
| InsertMob | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/insertmob/insertmob.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| InvSpace | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/InvSpace/InvSpace.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Kparser | Standalone | Standalone | [poroburu/kparser](https://github.com/poroburu/kparser) | Standalone parser, not an addon. Check for the specific approved fork. |
| Legacyac | Ashita | Native | [ThornyFFXI/LegacyAC](https://github.com/ThornyFFXI/LegacyAC) | Confirm the v4 interface of the bundled plugin and launcher ownership. |
| Libs | Ashita | Review | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/libs) | Shared runtime libraries. Do not install as an individual addon. |
| Libs | Windower | Review | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/libs) | Shared runtime libraries. Do not install as an individual addon. |
| lockpick | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/lockpick/lockpick.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Lootwhore | Ashita | Native | [ThornyFFXI/Lootwhore](https://github.com/ThornyFFXI/Lootwhore) | Separate 4.16 and 4.30 builds. Verify which release the server permits. |
| Lotomatic | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/tree/874285771a996c4205e3b8692d9e25965ad35628/addons/lotomatic) | Only a v3 implementation confirmed here. Find a maintained Ashita v4 port before mapping files. |
| Me | Ashita | Review | [mousseng/xitools](https://github.com/mousseng/xitools/blob/145c5c8cbd221b77d032885e3050c7c64f097b1a/addons/xitools/me.lua) | A module inside XITools. Confirm the containing bundle and permitted components. |
| MergeTables | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/mergetables/mergetables.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Minimap | Ashita | Native | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/blob/a8074265f9be39474d9a5a65c4994a3170b830cb/plugins/minimap.dll) | Native plugin distributed with the runtime. Check interface, ownership and update path. |
| MobPoolFix | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/mobpoolfix/mobpoolfix.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Mountmuzzle | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/tree/874285771a996c4205e3b8692d9e25965ad35628/addons/mountmuzzle) | Only a v3 implementation confirmed here. Find a maintained Ashita v4 port before mapping files. |
| MoveItems | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/MoveItems/MoveItems.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| NniTimer | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/NniTimer/NniTimer.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| NoMount | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/nomount/nomount.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Packetflow | Ashita | Native | [ThornyFFXI/PacketFlow](https://github.com/ThornyFFXI/PacketFlow) | The repository contains both Ashita 3 and 4 DLLs. Match the exact interface. |
| PartyPets | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/PartyPets/PartyPets.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Pbar | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/tree/874285771a996c4205e3b8692d9e25965ad35628/addons/pbar) | Only a v3 implementation confirmed here. Find a maintained Ashita v4 port before mapping files. |
| pet_fix | Windower | Review | [Lygre/addons](https://github.com/Lygre/addons/blob/9e4403a8eef99e0529f888443b0be3dd3d58a797/pet_fix/pet_fix.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| petparty | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/petparty/petparty.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| PluginManager | Windower | Review | [Windower/Lua](https://github.com/Windower/Lua/tree/32d578488114155d0dc4b52305fa460c3adff7e3/addons/plugin_manager) | Possible alias of Plugin Manager. Confirm the Phoenix listing before sharing the tested recipe. |
| posfind | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/posfind/posfind.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Pricer | Windower | Review | [Lygre/addons](https://github.com/Lygre/addons/blob/9e4403a8eef99e0529f888443b0be3dd3d58a797/Pricer/pricer.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Pupsets | Ashita | Review | [Sippius/Ashita-v4-addons](https://github.com/Sippius/Ashita-v4-addons/tree/992098123ad511f59c8e34fcbede7149046b6e74/pupsets) | Multiple copies. Confirm the intended maintainer. |
| pupswap | Windower | Review | [Windower/packages](https://github.com/Windower/packages/tree/756138eaf493320739a0eee7849164c4deb343a7/addons/pupswap) | Manifest requires automaton and settings plus the core APIs. Confirm Windower generation before targeting Windower 4. |
| REPL | Ashita | Review | [mousseng/xitools](https://github.com/mousseng/xitools/blob/145c5c8cbd221b77d032885e3050c7c64f097b1a/addons/repl/repl.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Revisible | Windower | Native | [AkadenTK/revisible](https://github.com/AkadenTK/revisible) | Includes EntityFlagChanger.dll. Review the native dependency separately. |
| rolldistance | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/rolldistance/rolldistance.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| ruptchat | Windower | Review | [erupt321/ruptchat](https://github.com/erupt321/ruptchat) | The archive exceeded the initial download budget. Check media and config paths before extraction. |
| Screenshot | Ashita | Native | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/blob/a8074265f9be39474d9a5a65c4994a3170b830cb/plugins/screenshot.dll) | Native plugin distributed with the runtime. Check interface, ownership and update path. |
| SetAffinity | Windower | Native | [rjtrenchard/SetAffinity](https://github.com/rjtrenchard/SetAffinity) | Launches a batch script. Review separately from Lua-only packages. |
| Sh_tlist | Windower | Review | [bitvalues/sh_tlist](https://github.com/bitvalues/sh_tlist) | The folder and Lua entry point use different names. Confirm the correct destination. |
| Shorthand | Ashita | Native | [ThornyFFXI/Shorthand](https://github.com/ThornyFFXI/Shorthand/releases/tag/1.26) | Separate native builds by Ashita interface and server. Horizon and standard assets carry different versions. |
| Skillchains | Windower | Review | [Ivaar/Skillchains](https://github.com/Ivaar/Skillchains) | Check original versus modified distributions. |
| SkillToPool | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/skilltopool/skilltopool.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| SpellToPool | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/spelltopool/spelltopool.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| SSOrganizer | Windower | Documentation | [Windower/docs](https://github.com/Windower/docs/blob/1daa6b8d8b247212f02c2b5da0987c472a58fd53/_pages/plugins/ssorganizer.md) | Official plugin documentation only. Check launcher distribution and whether a public source repository exists. |
| StatSearch | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/StatSearch/statsearch.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Status | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/HitPoints/libs/status/status.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Statustimers | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/statustimers/statustimers.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Targetbar | Windower | Review | [PasiXI/Targetbar](https://github.com/PasiXI/Targetbar) | Repository contains nested ZIP and 7z archives. Confirm the intended package. |
| TargetInfo | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/targetinfo/targetinfo.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| targetinfoEx | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/targetinfoEx/targetinfoex.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Targetlines | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/targetlines/targetlines.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| ThfKnife | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/ThfKnife/ThfKnife.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Toon | Ashita | Native | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/blob/a8074265f9be39474d9a5a65c4994a3170b830cb/plugins/toon.dll) | Native plugin distributed with the runtime. Check interface, ownership and update path. |
| Trainmon | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/Trainmon/trainmon.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| TrueFont | Ashita | Native | [SQLCommit/TrueFont](https://github.com/SQLCommit/TrueFont) | Check the Ashita 4.30 requirement and Unbound launcher revision. |
| tTimers | Ashita | Native | [ThornyFFXI/tTimers](https://github.com/ThornyFFXI/tTimers/releases/tag/v0.25) | Includes a native font DLL. Check interface compatibility and distinguish the two Phoenix forks. |
| TurnAround | Ashita | Legacy | [ProjectTako/ffxi-addons](https://github.com/ProjectTako/ffxi-addons/tree/712ff00ea2bd6a577232c6ed3ab728ecfde064f6/turnaround/ashita) | Uses the Ashita v3 API or identifies itself as v3. Confirm whether a v4 implementation exists. |
| UIBegone | Ashita | Review | [ryuutatsuo23-max/UIBegone](https://github.com/ryuutatsuo23-max/UIBegone) | Retail-focused release contains memory and connection patch modules. Confirm approved private-server build before use. |
| VendingMachine | Windower | Review | [garyfromwork/ffxi-windower](https://github.com/garyfromwork/ffxi-windower/blob/52d544ced4eedab8291da45dbc392c815da9ae97/VendingMachine/VendingMachine.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Watchexp | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/blob/874285771a996c4205e3b8692d9e25965ad35628/plugins/WatchEXP.dll) | Legacy native binary. Do not deploy it to an Ashita v4 installation. |
| Watchexp | Ashita | Native | [jsking216/WatchEXP-fork](https://github.com/jsking216/WatchEXP-fork) | Confirm fork provenance and supported interface before considering this plugin. |
| where | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/where/where.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| WhoGot | Ashita | Legacy | [InoUno/whogot](https://github.com/InoUno/whogot) | Uses the Ashita v3 API or identifies itself as v3. Confirm whether a v4 implementation exists. |
| WinControl | Windower | Documentation | [Windower/docs](https://github.com/Windower/docs/blob/1daa6b8d8b247212f02c2b5da0987c472a58fd53/_pages/plugins/wincontrol.md) | Official plugin documentation only. Check launcher distribution and whether a public source repository exists. |
| WXI Interface | Windower | Review | [TaruFFXI/WXI-Interface](https://github.com/TaruFFXI/WXI-Interface) | The project targets official servers. Check the private-server build and dependencies. |
| Xipivot | Ashita | Native | [HealsCodes/XIPivot](https://github.com/HealsCodes/XIPivot) | Check runtime directory and native requirements. Asset packs are outside this catalog. |
| Xipivot | Windower | Native | [HealsCodes/XIPivot](https://github.com/HealsCodes/XIPivot) | Check runtime directory and native requirements. Asset packs are outside this catalog. |
| XIUI | Ashita | Native | [tirem/XIUI](https://github.com/tirem/XIUI/releases/tag/v1.8.4) | Separate standard and Horizon assets. Horizon requires its own build. Verify both layouts and native dependencies. |
| Xivcrossbar | Windower | Review | [grayfox2510/XIVCrossbar](https://github.com/grayfox2510/XIVCrossbar) | Fork of AliekberFFXI. Check which fork was reviewed. |
| XIVHotbar | Windower | Review | [SirEdeonX/FFXIAddons](https://github.com/SirEdeonX/FFXIAddons/blob/b65290b7e177299f14eb1602e59957303efc48bc/xivhotbar/xivhotbar.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| XivHotbar2 | Windower | Review | [Technyze/XIVHotbar2](https://github.com/Technyze/XIVHotbar2) | Compare against the optimized fork before selecting a build. |
| XivHotbar2 | Windower | Review | [aregowe/XIVHotbar2](https://github.com/aregowe/XIVHotbar2) | Optimized variant. Confirm the reviewed fork and resource requirements. |
| Xivui | Ashita | Native | [ThornyFFXI/MiscAshita4](https://github.com/ThornyFFXI/MiscAshita4/tree/71a9474c2c8a54de2b4668be88d59e58b9880058/plugins) | Check the native XIVUi interface version. Do not substitute the similarly named Windower addon. |
| Yield | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/tree/874285771a996c4205e3b8692d9e25965ad35628/addons/yield) | Only a v3 implementation confirmed here. Find a maintained Ashita v4 port before mapping files. |
| ZoneName | Ashita | Review | [ShiyoKozuki/addons](https://github.com/ShiyoKozuki/addons/blob/3e2c919318c6a0cc94e8bc3242a20800ca911dae/Zonename/zonename.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| ZoneName | Windower | Review | [Icydeath/ffxi-addons](https://github.com/Icydeath/ffxi-addons/blob/815721e449ea4cfe43a1709498d819324407c1ad/zonename/zonename.lua) | Matching file in a collection. Verify original author, runtime and fork before writing a recipe. |
| Zoom | Ashita | Legacy | [AshitaXI/Ashita-v3](https://github.com/AshitaXI/Ashita-v3/tree/874285771a996c4205e3b8692d9e25965ad35628/addons/zoom) | Only a v3 implementation confirmed here. Find a maintained Ashita v4 port before mapping files. |

## No candidate on any platform

Names here may be launcher components, standalone tools or aliases.

- Att — Ashita
- balloonblue — Windower
- bgm — Ashita
- brokewatch — Windower
- calc — Ashita
- Deeps (GreasyGearBox) — Ashita
- Don't Drop The Soap — Ashita
- Enemybarbasic — Windower
- ffxidbevents — Windower
- Fillmode — Ashita
- gilledger — Ashita, Windower
- Journal — Ashita
- JSE — Windower
- Juggler — Windower
- NBA Jam — Ashita
- npcbox — Windower
- Parse Action Packet — Ashita
- Pull — Ashita
- questtracker — Windower
- SpellChecker — Windower
- Taxi — Ashita
- tTimers (Iparanza) — Ashita
- tTimers (Rhaba) — Ashita
- Vana'Dial — Ashita
- Wireframe — Windower
- xivbar2 — Windower

## Additional platforms without a match

- Allmaps — Windower
- Attendance — Ashita
- AzureSets — Ashita
- Balloon — Windower
- Barfiller — Ashita
- Battlemod — Ashita
- Blusets — Windower
- BoxDestroyer — Ashita
- charmed — Ashita
- Config — Windower
- DashCam — Windower
- Diagnostics — Ashita
- DressMe — Windower
- Equipviewer — Ashita
- Expmon — Windower
- GearInfo — Ashita
- Giltracker — Ashita
- Greed — Windower
- HXIClam — Windower
- Instantah — Windower
- InvSpace — Ashita
- InvTracker — Ashita
- Kparser — Ashita, Windower
- Logger — Ashita
- NoCampaignMusic — Ashita
- NyzulHelper — Ashita
- Pricer — Ashita
- Pupsets — Windower
- pupswap — Ashita
- Scoreboard — Ashita
- Screenshot — Windower
- Shorthand — Windower
- Skillchains — Ashita
- SpellBook — Ashita
- SpellCheck — Ashita
- XIVHotbar — Ashita
- XivHotbar2 — Ashita

## Tested layouts

| Name | Platform | Source | Pinned version | Files |
|---|---|---|---|---|
| Allmaps | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/allmaps) | a8074265f9be | 1 |
| Aspect | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/aspect) | a8074265f9be | 1 |
| atreplace | Windower | [lili-ffxi/FFXI-Addons](https://github.com/lili-ffxi/FFXI-Addons/tree/63cd875153d00f9ed0f00d5f08e4db5f45f7c224/atreplace) | 63cd875153d0 | 1 |
| Attendance | Windower | [ekrividus/Attendance](https://github.com/ekrividus/Attendance/tree/b43a5328359b2892af0ae9321bffec0dec378e6b/) | b43a5328359b | 1 |
| AzureSets | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/azureSets) | 5a35aeffa01a | 1 |
| Barfiller | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/barfiller) | 5a35aeffa01a | 5 |
| Battlemod | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/battlemod) | 5a35aeffa01a | 7 |
| Battlestations | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/BattleStations) | 5a35aeffa01a | 3 |
| Blist | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/blist) | 5a35aeffa01a | 1 |
| Blusets | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/blusets) | a8074265f9be | 2 |
| BoxDestroyer | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/boxdestroyer) | 5a35aeffa01a | 3 |
| cBlock | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/cBlock) | 5a35aeffa01a | 3 |
| CellHelp | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/cellhelp) | 5a35aeffa01a | 3 |
| Cfhblock | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/cfhblock) | a8074265f9be | 1 |
| Chains (HorizonXI Edition) | Ashita | [NerfOnline/Chains](https://github.com/NerfOnline/Chains/releases/tag/v0.86) | v0.86 | 3 |
| Chains (NerfOnline) | Ashita | [NerfOnline/Chains](https://github.com/NerfOnline/Chains/releases/tag/v0.86) | v0.86 | 3 |
| Changecall | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/changecall) | a8074265f9be | 1 |
| Chars | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/chars) | 5a35aeffa01a | 1 |
| ChatLink | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/ChatLink) | 5a35aeffa01a | 1 |
| Chatmon | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/chatmon) | 5a35aeffa01a | 10 |
| Chatmon | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/chatmon) | a8074265f9be | 19 |
| Checker | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/checker) | a8074265f9be | 1 |
| checkparam | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/checkparam) | 5a35aeffa01a | 1 |
| CleanCS | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/cleancs) | a8074265f9be | 1 |
| Clock | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Clock) | 5a35aeffa01a | 2 |
| Clock | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/clock) | a8074265f9be | 1 |
| Config | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/config) | a8074265f9be | 1 |
| ConsoleBG | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/ConsoleBG) | 5a35aeffa01a | 1 |
| Craftmon | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/craftmon) | a8074265f9be | 1 |
| CutsceneAddonHider | Windower | [StarlitGhost/CutsceneAddonHider](https://github.com/StarlitGhost/CutsceneAddonHider/tree/51a0ecf81812d07db2191adaaeff8413b48047dd/) | 51a0ecf81812 | 1 |
| DebugZone | Ashita | [sruon/Ashita4-DebugZone](https://github.com/sruon/Ashita4-DebugZone/tree/596749a67a3ffd1720acf6b8234e83088d7d18a7/) | 596749a67a3f | 1 |
| Deeps (Relliko) | Ashita | [relliko/Deeps](https://github.com/relliko/Deeps/releases/tag/v2.2.2) | v2.2.2 | 6 |
| Diagnostics | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/diagnostics) | 5a35aeffa01a | 1 |
| Digger | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/digger) | 5a35aeffa01a | 2 |
| Distance | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/distance) | 5a35aeffa01a | 1 |
| Distance | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/distance) | a8074265f9be | 1 |
| DistancePlus | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/DistancePlus) | 5a35aeffa01a | 1 |
| DParty | Windower | [Petewilmer/DParty](https://github.com/Petewilmer/DParty/tree/07dbe4c38bafc945dd0311270cb52a01d76efc77/) | 07dbe4c38baf | 2 |
| Drawdistance | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/drawdistance) | a8074265f9be | 1 |
| Dressup | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/DressUp) | 5a35aeffa01a | 11 |
| EasyNuke | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/EasyNuke) | 5a35aeffa01a | 1 |
| EnemyList | Windower | [bitvalues/enemylist](https://github.com/bitvalues/enemylist/tree/763ceb7b4cf9cdb3bba463ca6a247dfcb6e949b0/enemylist) | 763ceb7b4cf9 | 651 |
| ENMs | Ashita | [benrandallswg/enms_addon](https://github.com/benrandallswg/enms_addon/tree/b0ef745b852bdbe04cc5a5e1debd573c11dbe641/) | b0ef745b852b | 1 |
| Enternity | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/enternity) | 5a35aeffa01a | 1 |
| Enternity | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/enternity) | a8074265f9be | 1 |
| Equipmon | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/equipmon) | a8074265f9be | 5 |
| Equipviewer | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/equipviewer) | 5a35aeffa01a | 3 |
| EraDebuffed | Windower | [DiscipleOfEris/Windower4Addons](https://github.com/DiscipleOfEris/Windower4Addons/tree/0c5d80d7f0c7d08ccfa3153974bbb476ef5a5d3d/EraDebuffed) | 0c5d80d7f0c7 | 1 |
| EraDistancePlus | Windower | [DiscipleOfEris/Windower4Addons](https://github.com/DiscipleOfEris/Windower4Addons/tree/0c5d80d7f0c7d08ccfa3153974bbb476ef5a5d3d/EraDistancePlus) | 0c5d80d7f0c7 | 1 |
| EraMobDrops | Windower | [DiscipleOfEris/Windower4Addons](https://github.com/DiscipleOfEris/Windower4Addons/releases/tag/EraMobDrops-v1.6.3) | EraMobDrops- | 2 |
| EraPointWatch | Windower | [DiscipleOfEris/Windower4Addons](https://github.com/DiscipleOfEris/Windower4Addons/tree/0c5d80d7f0c7d08ccfa3153974bbb476ef5a5d3d/EraPointWatch) | 0c5d80d7f0c7 | 3 |
| EraScoreboard | Windower | [DiscipleOfEris/Windower4Addons](https://github.com/DiscipleOfEris/Windower4Addons/tree/0c5d80d7f0c7d08ccfa3153974bbb476ef5a5d3d/EraScoreboard) | 0c5d80d7f0c7 | 6 |
| event13helper | Windower | [lorand-ffxi/addons](https://github.com/lorand-ffxi/addons/tree/4da93c761eec88660cd93ce5f4ee86c8304f2759/event13helper) | 4da93c761eec | 1 |
| Expmon | Ashita | [InoUno/expmon](https://github.com/InoUno/expmon/tree/0026b39737f7a9837dd55d3f7a1ae082c09f926c/) | 0026b39737f7 | 1 |
| Fadeout | Ashita | [poroburu/addons](https://github.com/poroburu/addons/tree/68d3f0a3298bb0bd9b74d971879c8d3df9f9171f/fadeout) | 68d3f0a3298b | 1 |
| ffocolor | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/ffocolor) | 5a35aeffa01a | 2 |
| Filterless | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/filterless) | a8074265f9be | 1 |
| Filters | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/filters) | a8074265f9be | 1 |
| Fps | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/fps) | a8074265f9be | 1 |
| Gametime | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/gametime) | 5a35aeffa01a | 1 |
| GearSwap | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/GearSwap) | 5a35aeffa01a | 32 |
| Giltracker | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/giltracker) | 5a35aeffa01a | 2 |
| Hardwaremouse | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/plugins/hardwaremouse.dll) | a8074265f9be | 1 |
| Hideconsole | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/hideconsole) | a8074265f9be | 1 |
| Highlight | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/highlight) | 5a35aeffa01a | 5 |
| HitboxDisplay | Ashita | [sruon/Ashita4-HitboxDisplay](https://github.com/sruon/Ashita4-HitboxDisplay/tree/06699c22339653fe3814851cf438ce6f35fa816b/) | 06699c223396 | 2 |
| Hush | Ashita | [clanofartisans/ashita-hush](https://github.com/clanofartisans/ashita-hush/releases/tag/1.7.0) | 1.7.0 | 1 |
| hXI-Zzfps | Ashita | [Zanzah-Z/hXI-Zzfps](https://github.com/Zanzah-Z/hXI-Zzfps/tree/f6512d0f432960b75b67a2058c53f69e0bfed630/Zzfps) | f6512d0f4329 | 1 |
| hxigather | Windower | [jimmy58663/hxigather](https://github.com/jimmy58663/hxigather/releases/tag/v0.0.3) | v0.0.3 | 2 |
| hxinv | Ashita | [spkywt/hxinv](https://github.com/spkywt/hxinv/tree/8048d259a803dc7da33c3444277e772cca886be4/) | 8048d259a803 | 9 |
| HXUI | Ashita | [onimitch/HXUI](https://github.com/onimitch/HXUI/releases/tag/onimitch4) | onimitch4 | 1427 |
| Ime | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/ime) | a8074265f9be | 1 |
| Imguistyle | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/imguistyle) | a8074265f9be | 1 |
| indinope | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/indinope) | 5a35aeffa01a | 1 |
| InstaLS | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/instaLS) | 5a35aeffa01a | 1 |
| Instantah | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/instantah) | a8074265f9be | 1 |
| InvTracker | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/invtracker) | 5a35aeffa01a | 2 |
| jponry | Windower | [lorand-ffxi/addons](https://github.com/lorand-ffxi/addons/tree/4da93c761eec88660cd93ce5f4ee86c8304f2759/jponry) | 4da93c761eec | 1 |
| LatentChecker | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/latentchecker) | 5a35aeffa01a | 1 |
| Linker | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/linker) | 5a35aeffa01a | 2 |
| Links | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/links) | a8074265f9be | 1 |
| linuxfix | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/linuxfix) | 5a35aeffa01a | 1 |
| Logger | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Logger) | 5a35aeffa01a | 1 |
| Logincmd | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/logincmd) | a8074265f9be | 2 |
| Logs | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/logs) | a8074265f9be | 1 |
| Lookup | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Lookup) | 5a35aeffa01a | 1 |
| Luashitacast | Ashita | [ThornyFFXI/LuAshitacast](https://github.com/ThornyFFXI/LuAshitacast/releases/tag/v2.14) | v2.14 | 13 |
| MacroChanger | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/macrochanger) | 5a35aeffa01a | 2 |
| Macrofix | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/macrofix) | a8074265f9be | 1 |
| MacroMaster | Ashita | [bangplaysgames/MacroMaster---Ashitav4](https://github.com/bangplaysgames/MacroMaster---Ashitav4/tree/d21de4161c0938fc7f86e6176367eb4fa30a96c4/addons/macromaster) | d21de4161c09 | 1 |
| Mapdot | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/mapdot) | a8074265f9be | 1 |
| Minimap | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/plugins/minimap.dll) | a8074265f9be | 1 |
| minimapcontrol | Ashita | [onimitch/ffxi-ashita-minimapcontrol](https://github.com/onimitch/ffxi-ashita-minimapcontrol/releases/tag/1.2.2) | 1.2.2 | 4 |
| Mipmap | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/mipmap) | a8074265f9be | 1 |
| MobDB | Ashita | [ThornyFFXI/mobdb](https://github.com/ThornyFFXI/mobdb/releases/tag/v1.25) | v1.25 | 297 |
| MobLevel | Windower | [DiscipleOfEris/MobLevel](https://github.com/DiscipleOfEris/MobLevel/releases/tag/v1.2.0) | v1.2.0 | 2 |
| Move | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/move) | a8074265f9be | 1 |
| NoCampaignMusic | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/NoCampaignMusic) | 5a35aeffa01a | 1 |
| Nocombat | Ashita | [ThornyFFXI/MiscAshita4](https://github.com/ThornyFFXI/MiscAshita4/tree/71a9474c2c8a54de2b4668be88d59e58b9880058/addons/nocombat) | 71a9474c2c8a | 1 |
| Nostrum | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Nostrum) | 5a35aeffa01a | 22 |
| NyzulHelper | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/NyzulHelper) | 5a35aeffa01a | 1 |
| PartyHints | Windower | [rjtrenchard/partyhints](https://github.com/rjtrenchard/partyhints/tree/da95d71c79a2c8b1b76036d24d957302374e6ddb/) | da95d71c79a2 | 100 |
| Petinfo | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/petinfo) | a8074265f9be | 1 |
| PetTP | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/PetTP) | 5a35aeffa01a | 1 |
| Plugin Manager | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/plugin_manager) | 5a35aeffa01a | 2 |
| Pointwatch | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/pointwatch) | 5a35aeffa01a | 3 |
| Porter | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/porter) | 5a35aeffa01a | 1 |
| position_manager | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/position_manager) | 5a35aeffa01a | 1 |
| Quicksets | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/quicksets) | a8074265f9be | 1 |
| Recast | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/recast) | a8074265f9be | 1 |
| Respond | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/respond) | 5a35aeffa01a | 1 |
| Rhombus | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Rhombus) | 5a35aeffa01a | 3 |
| Scoreboard | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/scoreboard) | 5a35aeffa01a | 7 |
| Screenshot | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/plugins/screenshot.dll) | a8074265f9be | 1 |
| SearchQuotes | Ashita | [jquick/ashita-searchquotes](https://github.com/jquick/ashita-searchquotes/tree/6bade690cd08bc0b9a31f6839dc84930a8176db6/) | 6bade690cd08 | 1 |
| Sexchange | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/sexchange) | a8074265f9be | 1 |
| Shortcuts | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/shortcuts) | 5a35aeffa01a | 4 |
| shoutHelper | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/shoutHelper) | 5a35aeffa01a | 4 |
| Silence | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Silence) | 5a35aeffa01a | 1 |
| SimpleLog (Kunomaclis) | Ashita | [kunomaclis/SimpleLog](https://github.com/kunomaclis/SimpleLog/releases/tag/v1.2.1) | v1.2.1 | 18 |
| SimpleLog (Spike2D) | Ashita | [Spike2D/SimpleLog](https://github.com/Spike2D/SimpleLog/releases/tag/1.1) | 1.1 | 18 |
| Singlerace | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/singlerace) | a8074265f9be | 1 |
| SpeedChecker | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/SpeedChecker) | 5a35aeffa01a | 1 |
| SpellBook | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/SpellBook) | 5a35aeffa01a | 1 |
| SpellCheck | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/SpellCheck) | 5a35aeffa01a | 2 |
| Stfu | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/stfu) | a8074265f9be | 1 |
| Stopwatch | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/stopwatch) | 5a35aeffa01a | 1 |
| StratagemCounter | Windower | [lorand-ffxi/addons](https://github.com/lorand-ffxi/addons/tree/4da93c761eec88660cd93ce5f4ee86c8304f2759/StratagemCounter) | 4da93c761eec | 1 |
| StratHelper | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/StratHelper) | 5a35aeffa01a | 1 |
| Stubborn | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Stubborn) | 5a35aeffa01a | 1 |
| Tab | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Tab) | 5a35aeffa01a | 1 |
| TargetInfo | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/targetinfo) | 5a35aeffa01a | 1 |
| Text | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Text) | 5a35aeffa01a | 1 |
| THTracker | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/thtracker) | 5a35aeffa01a | 1 |
| Tickle | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Tickle) | 5a35aeffa01a | 1 |
| Timestamp | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/timestamp) | 5a35aeffa01a | 2 |
| Timestamp | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/timestamp) | a8074265f9be | 1 |
| tirem/emotes | Ashita | [tirem/Emotes](https://github.com/tirem/Emotes/tree/ab537b11121f36a4f9f5b9cdeb5339cb330a2d5f/Emotes) | ab537b11121f | 83 |
| Toon | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/plugins/toon.dll) | a8074265f9be | 1 |
| Tparty | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/TParty) | 5a35aeffa01a | 1 |
| Tparty | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/tparty) | a8074265f9be | 1 |
| Translate | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/translate) | 5a35aeffa01a | 4 |
| Treasury | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/Treasury) | 5a35aeffa01a | 1 |
| TrueSight | Ashita | [AshitaXI/Ashita-v4beta](https://github.com/AshitaXI/Ashita-v4beta/tree/a8074265f9be39474d9a5a65c4994a3170b830cb/addons/truesight) | a8074265f9be | 1 |
| tTimers | Ashita | [ThornyFFXI/tTimers](https://github.com/ThornyFFXI/tTimers/releases/tag/v0.25) | v0.25 | 1138 |
| Update | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/update) | 5a35aeffa01a | 1 |
| VisibleFavor | Windower | [Windower/Lua](https://github.com/Windower/Lua/tree/5a35aeffa01aa47ea2a7898a7015fccb586728a0/addons/VisibleFavor) | 5a35aeffa01a | 1 |
| WarnMe | Windower | [MarianArlt/warnme](https://github.com/MarianArlt/warnme/tree/21ff37f88d3b096368f949884351e1997c93900c/) | 21ff37f88d3b | 1 |
| xivpetbar | Windower | [Icydeath/ffxi-xivpetbar-addon](https://github.com/Icydeath/ffxi-xivpetbar-addon/tree/61376476649c595acc8b8039b18bfe7b591a018b/) | 61376476649c | 24 |
