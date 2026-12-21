# Creative Lab — lightweight creation workflow

Creative Lab is a public space for Human–AI experiments, not a physics simulator or a copy of AI Native OS governance.

## Publication rule

- `main/index.html` is the **public experience**. Do not change it just because an observation or suggestion was made.
- An observation is **evidence to discuss**, not automatic authorization to implement.
- For meaningful behavioral changes, discuss alternative explanations, the model's assumptions, and trade-offs before implementation.
- Prototype on a separate branch, preferably with a Pull Request showing the proposed change and test notes.
- Publish only after a conscious release decision. Group related fixes rather than increasing version numbers per conversation turn.
- Record what was actually tested; distinguish static source checks from live browser verification.
- Human can suggest, critique, reject, or approve; AI should propose independent hypotheses, objections, and alternatives. Neither side's first proposal is automatically correct.

## Version convention

- Public version: `vMAJOR.MINOR` only for coherent, reviewed changes.
- Iterative commits/PRs do **not** increment public version.
- Current `v0.7` is a **provisional baseline**, not evidence of physical correctness or verified quality.
- Future version names are decided when a candidate is accepted, not before.

## Observation → experiment → release

1. **Observe:** Record what was seen, the conditions, and what remains uncertain.
2. **Discuss:** Distinguish factual behavior, physical analogy, and artistic rules; consider at least one alternative.
3. **Prototype:** Use a branch/PR and describe expected behavior and test method.
4. **Verify:** Check code and actual browser behavior where possible; keep limitations explicit.
5. **Release:** Deliberately merge, update version and a short release note; compare against baseline.

## Open questions

- What are the particles: material dust, abstract agents, or several interacting species?
- Is the circle a planet, force field, absorber, or visual metaphor?
- Should contact mean capture, scattering, reflection, or transmission?
- Is the aim physical realism, legible interaction, or unexpected emergent behavior?

Avoid publishing private conversations, credentials, ANO internal materials, company information, or personal information.

## Application projects — roadmap-led delivery

Human direction, 2026-11-07: preserve both the application's structure and the way Human and AI take an idea into sustained use. [Direction and interim rationale](https://github.com/rolo9/ai-native-os/issues/147#issuecomment-6700280789).

For a new application in this Lab:
1. Identify the intended user, the problem, a real usage cycle and what would make the result useful enough to keep using.
2. Outline the whole system before selecting isolated screens or infrastructure: connect domain rules and content to application behavior, data, storage/access, updates and everyday operation. Resolve details when their stage needs them; do not require every detail to be fixed up front.
3. Create the project's roadmap before implementation, with meaningful stages, dependencies, completion evidence, unknowns and the next action. Adapt the stages to the project rather than copying the meal-planner checklist unchanged. **Every new or revised roadmap must also specify planned chat/runtime handover points and the continuation information to preserve at each point**, following the [Protocol runtime-continuity section](https://github.com/rolo9/ai-native-os/blob/main/00_System/AI-Collaboration-and-Context-Protocol.md#runtime-continuity-and-fresh-recovery).
4. Work against that roadmap. Check how a local change affects the goal and the domain/application/operation connection. Revise the plan when assumptions or scope change; do not keep polishing a detail while the end-to-end use remains broken. Ordinary progress does not require a Human approval at each step.
5. Test an actual usage cycle, including input/correction burden, persistence/recovery and maintenance. A convincing screen, a successful calculation or following the plan is not sufficient evidence of continued usefulness.
6. Keep the roadmap, current artifact references, decisions and verification results recoverable for a successor. Record what helped, what failed, why the plan changed and what remains unverified.

The roadmap is an orientation and revision tool, not a fixed procedure whose compliance proves success. Existing publication, privacy and project-specific execution holds still apply.

For the current meal-planner, finish the primary user's useful household app first. Its [post-launch review](projects/meal-planner/ROADMAP.md) owns evaluation of this approach and the later copy/customization/reuse direction. Do not start a generic framework or add all storage providers now. Extract a provisional reusable application structure and delivery method from actual results; their transfer to a different app remains unverified until tried.

改修で再利用できる制約・失敗・復旧条件が判明したら、その案件の既存記録に公開可能な範囲で実証状況と根拠を残す。移動・訂正時は通常入口から再確認し、別の台帳は増やさない。

### 改修の検証と分担

更新担当は停止前・完了前に[配備前後の判定](#配備前後の判定)を使う。こさじは専用の接続確認も必須。

初回案や環境質問の前に、該当する実装・配備・障害記録を確認する。別案件の同じ操作や制約に関する知見が利用できる場合は、再利用条件と未検証の差を確認する。例として、保存や在庫操作では既存の二重適用防止を先に確認し、同一操作の再送、同じ識別子で内容が違う場合、同内容の別操作を区別する。確定前の中断と確定後の応答消失で復旧方法が変わるかを、該当改修の検証に含める。新たに得た一般化可能な条件・反例は既存の改修記録に残す。個人情報や非公開の参照先は掲載しない。

2026-12-12 試行開始。新規アプリの最初の動作確認と既存改修で以下を使う。後続の配備・復旧・利用者確認も適用する。

1. **着手時**　担当AIは元の依頼から「誰がどこで何をすると、何が変わり、何が保たれるか」を一例と反例で既存Issue/PRに固定する。意味が分かれる場合だけ判断を求める。稼働版と隔離コピーの一致、必要な権限、合成データ、既存テストの実行方法を確認。変更がデータに及ぶなら元の粒度・履歴・再集計、増加時の読取負担も点検する。
2. **実装と反復**　変更箇所と依存先から対象テストを選ぶ。修正前の再現を確認し、候補の変更ごとに対象だけを実行。失敗時は原因仮説と次の差分を残して再試行。同一失敗が連続、または対象3回（初回と再試行2回）で自動反復終了。原因・環境・要件を切り分け、追加実行の根拠を記録。接続不良で機能テストを繰り返さない。
3. **候補確定**　対象成功後、同じ候補で全回帰を原則1回。全回帰失敗後の修正は対象から再開、全回帰は計2回まで。候補・入力・環境の版を結果に付け、変更時は古い合格を流用しない。件数減少、skip、テストや期待値の変更理由を確認。重要な未検証項目は保留。詳細ログは隔離側に残し、AIには件数と初発の失敗、必要な周辺だけ渡す。
4. **レビューと差し戻し**　実装担当から検証担当へ元の条件、版、差分、テスト変更、実測結果を渡す。保存・削除・認証・移行・テスト緩和は、利用可能で許可された別担当に読み取り専用で反例と復旧を確認させる。指摘には再現条件を求め、再現したら実装へ戻す。別担当を使えない場合は別入力の機械試験と自己点検を記録し、独立確認は未実施とする。重大な疑義が残るときは配備保留。利用者には実機の操作感と採否など本人にしか判断できない点を渡す。
5. **試行の評価**　既存Issue/PRに対象・全回帰の実行回数、失敗理由、差し戻し、本人の再指示、実測できたクレジット差（観測不能なら不明）、配備後の不具合を残す。次の同程度の改修で比較し、回数上限を見直す。テスト件数から料金を換算しない。

#### Nodeでの実行

[check.mjs](scripts/check.mjs)を隔離した作業場所へ取得。Node標準のテストランナーを使える場合、担当AIが対象と全回帰を次の順で実行する。ファイル名は実際の対象に置換。必要な環境変数やビルドはプロジェクトの手順に従う。

```sh
node check.mjs ../attempts.json focus tests/changed.test.mjs
node check.mjs ../attempts.json full
```

状態ファイルは案件ごとに一つ、非公開で直列使用。途中再開でも引き継ぐ。終了値0はテスト通過、1は失敗、2は順序・予算等の停止。120秒、出力8MiBを初期上限とする。初発の失敗行で重複検出するため原因は別途確認。独自ランナーの場合は既存コマンドで同じ判定を記録する。スクリプトの適用範囲は呼び出した試験のみ。全件の網羅、版の一致、実機、請求額は別途照合。

#### アプリ開発の未解決課題

- 非公開ソースと実行環境を継続利用できる場合に、変更時フック・CI・配備前の強制チェックを検討。実行枠と権限を確認し、家庭データを外部へ送らない。現状は担当が起動する試行。
- 別担当でも同じ見落としが続いたら異種モデルで匿名化差分を比較する。Claude Code採用には利用資格・費用・ソース共有範囲の判断が必要。比較は検出できた欠陥と追加費用で行う。
- 実端末・宅外経路の自動試験は接続可能な検証環境が前提。実測費用の自動停止は案件別使用量を取得できる環境が前提。いずれも未導入。

### Application updates — AI-led verification and user checks

Apply when the AI takes up an authorized change to an existing app that can affect its behavior, delivery, runtime, configuration, storage, or data format. Start before the first edit or deployment action, including configuration-only changes and prepared releases. For an update already in progress, reconcile the baseline and evidence before the next material action. Documentation-only edits without app impact need no app release check. The app's existing Issue/PR, roadmap and release boundaries govern the work.

1. **Before changing anything:** Identify the current deployed version, proposed source/artifact and target environment. Compare their effects on code, runtime/dependencies, configuration/access, storage location and data format. Record the relevant differences, what has been checked for no impact, and any uncertainty. Where persisted data or its meaning could change, check representative old data in an isolated copy, confirm what survives and how migration behaves under retry or interruption when relevant, and verify an available backup and practical restore path. Determine separately whether reverting the application also requires restoring data or configuration, and what happens to writes made after the update. If a material compatibility or recovery condition cannot be verified, stop the affected deployment and say what is needed and who can resolve it.
2. **After each relevant change or deployment:** The update owner runs the available authorized checks first, including changed behavior and affected existing flows, then reads back the deployed version, configuration and available health/data evidence where applicable. Record date, source commit or artifact/revision, target and actual test environment, relevant checks and results, remaining gaps, and the next action. Distinguish local simulation, preview and live evidence. Preserve the smallest reproducible evidence. A material failure goes through the existing fix, rollback or decision boundary. Report the affected check as pending whenever its evidence is unavailable.
3. **Ask for a user check when it becomes actionable:** If a check needs a device, account, location or real usage the AI cannot access, the AI asks in its next user-facing update without waiting for a status question. Give the timing or prerequisite, whose device and which entry point to use, a short sequence of actions, the expected visible result and what to report if it differs. Batch related actions when useful. If the human must perform an earlier action before the AI can continue, request that action at the point of the blocker. Use only the minimum human action needed. Record the response and close the loop with the outcome or the next corrective step. Keep operational checks distinct from Human Judgment or release approval.

Use the existing implementation Issue or PR for per-update evidence and user-check results. Link the confirmed release/version and outstanding acceptance work from the existing changelog/roadmap as applicable. For kosaji-biyori, use the [CHANGELOG](projects/meal-planner/CHANGELOG.md) for the released version and the [roadmap](projects/meal-planner/ROADMAP.md) for acceptance items that affect progression. Keep actual household data, private URLs and secrets in their existing private locations.

**First live application:** Use the next authorized real app update in Creative Lab, with kosaji-biyori as the first candidate if its update is taken up first. In that update's Issue/PR, record whether impact and recovery were assessed before the applicable action, whether the AI ran and recorded its checks first, and whether any human-only check was requested proactively and resolved. Compare with the previous comparable update when evidence is available. Note status prompting, rework or waiting still required of the user. If no human-only check arose, report that branch as unexercised and check it when it first occurs. A written workflow alone is not live evidence.

This applies the [ANO Protocol](https://github.com/rolo9/ai-native-os/blob/main/00_System/AI-Collaboration-and-Context-Protocol.md) and [Controller](https://github.com/rolo9/ai-native-os/blob/main/00_System/Controller.md) to app maintenance. Existing authority, release, privacy and recovery boundaries govern each action. A test request conveys what to verify. Any change that needs a Human decision is presented separately with the decision and consequence.

### 配備前後の判定

担当AIは依頼に省略があっても、ロードマップと最新Issueの後続訂正・復旧まで読む。利用者が普段開く入口、保持するデータ、実際の操作と失敗例を特定。更新前と同じ経路で更新後も再読込・保存済み内容・代表操作を確認する。管理画面、HTTP 200、プロセス稼働、ログイン画面だけでは代用不可。新規初回は旧版がないためこの更新用判定は使わず、通常入口で初回表示・再読込・代表操作と撤退方法を確認する。

**転送は停止前に終える。** 作業側で承認物の版・照合値と配置済みファイルを確認。一致なら転送不要。未着なら実行環境と利用者端末を区別し、既存の許可済み共有先へのコピー、または端末から管理画面へのアップロードのうち利用可能で短い経路を一つ選ぶ。作業環境で読めても端末にあるとは限らない。権限やファイル選択が障壁なら、理由・対象・配置先を示しその一操作だけ本人へ。接続先の新設や公開、重複転送をしない。着地後の照合は担当が再開し、内容・差分・旧版・退避先・復旧方法・保留中の保存を確認してから停止。停止が必要なバックアップは正常停止後、差し替え前に実体確認。判定不能なら書き換えない。

**更新の検収**　担当が[判定器](scripts/release-check.mjs)を非公開の作業場所で実行。本人に入力させない。次の雛形に実測だけを入れる。例の usual は実利用入口。別経路は extraRoutes に列挙し両時点の routes に同名の結果を追加。こさじは kosaji 指定で usual＝通常HTTPS、lan＝宅内の両方が必須。内部確認は[従来の必須手順](#こさじ日和--更新再起動後の外部接続確認毎回必須)も実施する。

```json
{"previous":"","release":"","incidentReview":"","delivery":"","recovery":"","ready":false,"extraRoutes":[],
 "before":{"version":"","routes":{"usual":{"reload":false,"data":false,"action":false,"proof":""}}},
 "after":{"version":"","routes":{"usual":{"reload":false,"data":false,"action":false,"proof":""}},
 "backup":"","deployed":"","preserved":"","device":false,"deviceProof":""},"verified":false}
```

- previous/release は稼働版と候補版。incidentReview は前の障害と対策、delivery は受渡し元・着地照合結果、recovery は戻し方。ready は停止前条件を満たした時だけ真。proof は日時・入口の別名と観測結果。実URLや家庭の内容は公開しない。
- backup は退避実体、deployed は稼働版の照合、preserved は前後比較の証拠。verified は退避・適用・保持・対象試験がすべて合格した時だけ真。こさじは after に running、selfOnline、healthResolved、serve、upstream、date、stockFirst、cancel の真偽を追加。順に接続稼働、NAS自身オンライン、未解決警告なし、転送先、内部応答、当日、ストック初期表示、取消。実機は証拠付きで別表示。
- 停止前に `node release-check.mjs before kosaji < evidence.json`、反映後に before を保持して同じコマンドの before を after に替える。他アプリは kosaji を app に替える。失敗時は不足を解消するまで次へ進まない。更新前不通は保留。反映後不通は適用済み・検収未了。障害復旧は別記し、事前確認を後から合格にしない。担当検収済みでも実機未確認を区別する。
- 実行できない時は同じ項目を手動照合し手動と明記。確認不能は未了。結果をIssueと本人報告で統一し、未了なら終了を勧めない。判定器は申告の欠落検出のみ。自動疎通・配備の強制停止・証拠の真偽判定はしない。[合成試験](scripts/release-check.test.mjs)の再実行は判定器変更時だけ。
- 次回は本人の介入内容、転送回数・やり直し、停止時間、通常経路の検出結果、本人が先に見つけた不具合を既存の作業記録に残す。二重入力や手戻りが増えたら不要な転記を削る。通常経路の確認は残す。

### こさじ日和 — 更新・再起動後の外部接続確認（毎回必須）

2026-11-18の所有者指示。こさじ日和の更新、NAS/アプリ/接続用コンテナの再起動、接続障害からの復旧をAIが担当するたび、完了報告の前に以下を実施する。アプリだけを更新してTailscale設定を変更しない場合も省略しない。

1. アプリと接続用コンテナの稼働を確認する。**コンテナの「実行中」だけでは接続正常と判定しない。**
2. NAS接続用コンテナで `tailscale status --json` を読み、`BackendState=Running` と **NAS自身の `Self.Online=true`** を確認する。利用者のiPhone等のPeer.Onlineで代用しない。
3. `Health` を確認し、警告/エラーがあれば内容と影響を調べて記録する。未解決なら正常完了と報告しない。
4. `tailscale serve status` で既存の家族限定HTTPSと正しいアプリへの中継を確認する。確認のためにFunnel公開やアクセス権拡張を行わない。
5. 接続用コンテナから、既存の許可された利用ホスト名をHostに指定してアプリへHTTP要求を行い、期待する応答を確認する。Hostなしのループバック要求は403になり得る。内部の200応答はiPhoneからの到達確認と区別する。URL等の実値は非公開の既存記録を利用する。
   - 宅内成功・通常HTTPS不通なら、再起動前に復旧を遅らせない範囲で同時刻の接続元、名前解決、接続・TLS、HTTP応答、画面表示のうち最後に成功した段階と最初の失敗を記録。観測できない段階は不明。許可された接続元で [Tailscaleの経路表示](https://tailscale.com/docs/reference/connection-types) を確認できれば、対象との直接・中継・不明を区別。接続元が違えば別観測。中継ログだけで当該通信の経路や原因を断定しない。実値は非公開。
6. 結果・日時・対象版・復旧操作・未確認事項を担当Issueへ記録する。オフラインなら原因を確認し、既存の許可範囲の復旧後に2〜5を再確認する。認証/権限変更が必要なら別の判断として扱う。
7. AI側の確認後、普段のiPhoneホームアイコンからの起動確認が必要なら、所有者から聞かれる前に依頼し、その返答を記録する。実施できない確認は未確認と明示する。

これは更新・保守作業の完了手順であり、定時の監視タスクを新設する指示ではない。自動再起動後の常時監視や恒久的な自動復旧を実装したものとも扱わない。今回、コンテナ稼働中でもNAS自身がオフラインであり、接続用コンテナ再起動後にオンラインと本体200を確認し、その後所有者がiPhoneでの表示成功を報告した。[実施記録](https://github.com/rolo9/creative-lab/issues/13)

### Chat handover in the roadmap — required, 2026-11-09

A single project may need several chats before completion. Plan handovers at recoverable stage boundaries, such as a saved and verified release before starting a separate connection or operation change. For each point, state the work boundary, what must be saved and where, and the next work to recover. Preserve the artifact/version, verified results, decisions/constraints, unfinished work, attempted operations and outcomes, uncertain side effects, and private artifact recovery references in the existing authoritative records. Keep private content and credentials out of this public repository.

At those points, the AI checks the saved state by reading it back and assesses whether to move to a fresh chat; if a new chat must be opened by Human, provide a short trigger without requiring Human to reconstruct the history. Move earlier if continuity deteriorates, revise planned points as work changes, and do not delay a needed handover merely to finish the project in one push. Do not rely on getting a final summary from a chat after it reaches its limit, or impose a fixed message-count deadline. Verify the method through actual successor recovery and Human correction/handover burden; a written plan alone is not success.
