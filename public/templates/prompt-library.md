# Prompt library / مكتبة الأوامر

Twelve patterns worth keeping. Replace the `[bracketed]` parts. Each pattern
lists the failure mode, because knowing how it breaks is the whole skill.

---

## 1. Summarise for a specific reader

```
Summarise the text below for [reader: a busy manager / a beginner].
Keep: decisions, numbers, deadlines.
Drop: background, examples, restated points.
Format: at most 5 bullets, each under 15 words.

Text: [paste]
```

**Fails when:** the reader is not named — you get a generic summary of everything.

## 2. Critique before rewriting

```
Act as a demanding [role: editor / reviewer].
List the 3 weakest parts of the text below and why, in one line each.
Do not rewrite it yet.

Text: [paste]
```

**Fails when:** you ask for a rewrite immediately — models polish instead of diagnosing.

## 3. Rewrite with a constraint

```
Rewrite the paragraph below so that:
- it stays under 40 words
- it keeps every number
- it removes all adjectives
Return only the rewritten paragraph.

Paragraph: [paste]
```

**Fails when:** constraints are not countable ("shorter", "more professional").

## 4. Extract structured data

```
Extract every [invoice / contact / date] in the text into this exact CSV header:
field1,field2,field3
If a value is missing, write NULL. Do not invent values.
Return CSV only.

Text: [paste]
```

**Fails when:** you do not specify the missing-value behaviour — models fill gaps.

## 5. Explain at two levels

```
Explain [concept] twice:
1. To a 12-year-old, in 2 sentences, no jargon.
2. To a professional, in 4 sentences, with the trade-offs.
Label them "Simple" and "Precise".
```

**Fails when:** you ask for one explanation and then complain it is either too shallow or too dense.

## 6. Plan backwards from a deadline

```
I need [outcome] by [date]. I can work [hours] per week.
Give me a week-by-week plan where each week has one deliverable and one risk.
Do not include motivation advice.
```

**Fails when:** the plan ignores your real capacity — always state hours.

## 7. Generate options, then choose

```
Give 10 options for [thing]. Each option: a name (max 4 words) and one line of reasoning.
After the list, recommend 2 and say why the other 8 lose.
```

**Fails when:** you ask for "the best" option — you get the safest one.

## 8. Translate, then review

```
Translate the text into [Arabic/English].
Rules: keep product names untranslated; keep numbers as Western digits;
match the register of [formal/informal].
Then list any phrase where the translation lost meaning.

Text: [paste]
```

**Fails when:** register is unspecified — you get a literal translation that reads foreign.

## 9. Role-play a hard conversation

```
You are [a client who is unhappy about X]. I will practise explaining [Y].
Stay in character, reply in 2 sentences, and be realistically difficult.
After 5 exchanges, stop and give feedback.
```

**Fails when:** you tell it to be nice — the practice is worthless.

## 10. Compress without losing meaning

```
Reduce the text below to 25% of its length.
Keep: the main claim, the strongest evidence, the call to action.
Cut: hedging, restatement, adjectives.
Show the word count before and after.

Text: [paste]
```

## 11. Find what is missing

```
Here is my [plan / page / script]. List what a skeptical reader would ask
that the text does not answer. Questions only — no answers, no praise.
```

**Fails when:** you ask "is this good?" — you get encouragement, not gaps.

## 12. Turn a process into a checklist

```
Below is a description of how I do [task]. Turn it into a numbered checklist
a beginner could follow. Each step must start with a verb.
Flag any step that depends on information not in the description.

Description: [paste]
```

---

## House rules / قواعد عامة

1. **One task per prompt.** Two tasks = two prompts.
2. **State the format.** Otherwise you get prose when you wanted a table.
3. **Give one example.** A rough example beats three paragraphs of instruction.
4. **Iterate, do not restart.** Say what was wrong; keep the context.
5. **Never trust numbers, names or quotes** without checking the source.

---

*Template by FreeKit — CC BY 4.0.*
