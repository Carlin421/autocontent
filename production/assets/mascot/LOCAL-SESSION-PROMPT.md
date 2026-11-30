請用 Claude in Chrome，在我已登入的 ChatGPT 網頁版，替「Roarpal（吼伴）」吉祥物小恐龍生成新姿勢的圖片。我已經知道並接受：讓 AI 操作網頁版 ChatGPT 可能違反 OpenAI 的使用條款，有帳號風險。

## 操作規則（降低帳號風險，請嚴格遵守）
- 全程在一個看得到的 Chrome 分頁裡操作，一次只送出一張圖的要求，等它完全生成好才做下一張。
- 每張之間至少等 1 分鐘，照正常人的速度操作，不要連續大量送出。
- 遇到驗證碼、警告訊息、用量上限或任何異常，立刻停下來告訴我，不要嘗試繞過。
- 不要更改 ChatGPT 帳號的任何設定，不要開新的付費功能。
- 全部在同一個新的 ChatGPT 對話裡完成，比較能維持角色一致。

## 參考圖（第一次要求時附上這兩張）
GitHub repo `zanny1026/linkedu_game` 的 `docs/design/mascot/source/reference-sheet-1.webp` 和 `reference-sheet-2.webp`。
電腦上有這個 repo 就 `git pull origin main` 後取用；沒有的話 clone 下來，或請我直接提供檔案。

## 每一張都先貼這段「共用的開頭」
```text
Using the attached reference sheets, draw the SAME character in a new pose: a cute chubby orange baby dinosaur with a big round head, large round white eyes with black pupils, two small white teeth, a few freckle dots on the snout, a cream-colored belly, rounded blue spikes on the head and down the back and tail, short arms, short legs with cream toes.

Match the reference exactly: same proportions, same face, same colors, same number of spikes, same outline thickness.

Style: flat 2D vector cartoon, thick uniform dark navy outline, solid flat colors, no gradients, no shading, no texture.

Composition: one single character only, full body, centered, generous empty margin on all sides, nothing cropped.

Background: transparent PNG. If transparency is not possible, use pure white #FFFFFF. No ground shadow, no floor, no scenery.

No text, no letters, no numbers, no logos, no watermark.

Square image, 1024x1024 or larger.

Pose:
```

## 要生成的姿勢（依序，一次一張）
1. `teacher.png`：Standing, wearing thin round glasses (eyes clearly visible through them), holding a wooden pointer stick in one hand, friendly teacher smile.
2. `scientist.png`：Standing, wearing a white lab coat with a pocket and safety goggles pushed up on its forehead (eyes fully visible), curious expression, one hand on its chin.
3. `write.png`：Standing, writing in a small spiral notebook with a pencil, tongue slightly out in concentration.
4. `aha.png`：Standing, pointing up with one short arm, a yellow light bulb glowing above its head, excited open-mouth smile.
5. `sit.png`：Sitting on the ground with legs stretched forward, relaxed and smiling.
6. `grad.png`：Standing, wearing a dark navy graduation cap with a yellow tassel, both arms raised, eyes closed as happy curved arcs, mouth wide open laughing.
7. `read.png`：Standing, holding a big open blue book with both short arms in front of the belly, eyes looking down at the pages, focused and happy.

## 檢查（每張生成後）
- 頭上的刺數量、臉（眼睛、兩顆牙、鼻吻上的雀斑點）、顏色要跟參考圖一致。
- 不能有文字、地面陰影。
- 不對就在同一個對話裡請它重畫一次；重畫兩次還是不對，就記下來跳過。

## 存檔
- 下載每張圖，用上面的檔名存到 `~/Roarpal-mascot/` 資料夾。
- 全部完成後，列出每張的檔名、是否通過檢查、有什麼問題，告訴我資料夾位置。
