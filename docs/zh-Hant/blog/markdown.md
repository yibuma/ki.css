---
title: 一篇文章裡的 Markdown
description: 標題、清單、提示框、程式碼、表格、圖片和註腳，都在一篇文章裡，還能看到它的 Markdown。
date: 2026-12-24
---

這整篇文章就是一個 Markdown 檔案。把上面的「頁面」切換到「Markdown」就能看到它。複製一份，換成你自己的文字。

## 文字

文字可以是**粗體**、*斜體*、***又粗又斜***、~~刪掉的~~，也可以是 `code`。[連結](../guide/text.html)有底線。註腳[^1]把補充說明放到一旁，不打斷內文。

Markdown 沒有符號的地方，就寫 HTML：<mark>標記</mark>、<ins>新增</ins>、H<sub>2</sub>O、10<sup>3</sup>、<abbr title="Cascading Style Sheets">CSS</abbr>，還有 <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd> 這樣的按鍵。<small>小字是灰色的。</small>

### 小一級的標題

多一個 `#`，標題就小一級。在這裡字級不變，只是前面多一個符號。

---

分隔線之後，是另一件事。

## 清單

- 麵包
- 起司
  - 一塊軟的
  - 一塊硬的
- 蘋果

1. 把麵包切開。
2. 夾上東西：
   1. 先放起司，
   2. 再放切成薄片的蘋果。
3. 吃掉。

### 待辦事項

- [x] 寫完文章
- [x] 唸出聲來聽一遍
- [ ] 在手機上看看
- [ ] 發布

## 引用

> Markdown 的語法，設計時最重要的目標就是盡可能好讀。
>
> <small>John Gruber，[Markdown](https://daringfireball.net/projects/markdown/)</small>

## 提示框

> [!NOTE]
> 提示框就是一段引用，第一行寫 `[!NOTE]` 這樣的詞。

> [!TIP]
> 一共有五種，每種有自己的顏色。

> [!IMPORTANT]
> 不是每個工具都支援。要加什麼，請見 [Markdown 工具](../guide/text.html#tools)。

> [!WARNING]
> 一篇文章裡放得太多，就一個也沒人看了。

> [!CAUTION]
> 紅色的留給無法復原的事。

## 程式碼

放在兩行反引號之間，每行三個。第一行的三個後面，可以寫上語言的名稱。

```js
const row = (name, size) =>
  name.padEnd(12) + size.padStart(6);

console.log(row("ki.css", "7 KB"));
console.log(row("fonts", "193 KB"));
```

## 表格

第二行裡的冒號決定一欄怎麼對齊：`:---:` 是置中，`---:` 是靠右，數字適合靠右。

| 行星   | 光環 | 直徑（km） |
| ------ | :--: | ---------: |
| 地球   | 沒有 |     12,756 |
| 土星   |  有  |    120,536 |
| 海王星 |  有  |     49,528 |

## 圖片

![WILL FIT，每個字母都在一樣寬的格子裡。](../assets/cells.svg)

帶說明的圖片要用 HTML：

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="三個並排的方框：一個窄的、一個寬的，再一個窄的。">
  <figcaption>文件裡的一個頁面：選單、內文、目錄。</figcaption>
</figure>

## 摺疊區塊

<details>
<summary>這裡面也能寫 Markdown 嗎？</summary>

可以，先空一行：

- **粗體**
- 一個[連結](../guide/blocks.html#details)

</details>

[^1]: 註腳在這裡，點箭頭可以回到內文。
