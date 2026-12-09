# Roboteer Engineering Process (REP)

<div class="rb-rep-hero" markdown>
<div class="rb-rep-hero-text" markdown>
The REP is how the Lutheran Roboteers turn a problem into a tested, working part of the robot: eight steps, repeated as a loop.

<div class="rb-rep-rules">
<span><b>↻</b> Repeat for each subsystem</span>
<span><b>→</b> Each loop = a new version</span>
<span><b>✓</b> Finish "Done when" before moving on</span>
</div>
</div>
<div class="rb-rep-badge">
<strong>REP</strong>
<span>Like a rep in training: each one makes the robot stronger</span>
</div>
</div>

<div class="rb-rep-phases">
<span>Three phases:</span>
<span class="rb-ph rb-ph-plan">Plan it (1–4)</span>
<span class="rb-ph rb-ph-build">Build &amp; test it (5–6)</span>
<span class="rb-ph rb-ph-learn">Learn from it (7–8)</span>
</div>

## The eight steps

<div class="rb-rep-loop" markdown>

<div class="rb-rep-step rb-ph-plan" id="step-1" markdown>
<div class="rb-rep-head" markdown="span"><span class="rb-rep-num">1</span>:material-target:<span class="rb-rep-name">Define</span></div>
<p class="rb-rep-q">What must the robot do? What limits us?</p>

- Read the [game manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf): tasks, penalties, size limits.
- Write measurable goals. Sort must-haves from nice-to-haves.

<p class="rb-rep-done"><strong>Done when:</strong> goals are measurable; top 3 agreed.</p>
</div>

<div class="rb-rep-step rb-ph-plan" id="step-2" markdown>
<div class="rb-rep-head" markdown="span"><span class="rb-rep-num">2</span>:material-magnify:<span class="rb-rep-name">Research</span></div>
<p class="rb-rep-q">How have others solved this?</p>

- Study past robots, videos and vendor parts.
- Find a proven design to start from. Save 3+ sources.

<p class="rb-rep-done"><strong>Done when:</strong> you can name 2 proven approaches.</p>
</div>

<div class="rb-rep-step rb-ph-plan" id="step-3" markdown>
<div class="rb-rep-head" markdown="span"><span class="rb-rep-num">3</span>:material-lightbulb-outline:<span class="rb-rep-name">Brainstorm</span></div>
<p class="rb-rep-q">What are our options? Which is best?</p>

- Sketch 3+ ideas, including one wild one.
- Score them in a decision matrix. Pick by score, not by vote.

<p class="rb-rep-done"><strong>Done when:</strong> a winner is chosen with evidence.</p>
</div>

<div class="rb-rep-step rb-ph-plan" id="step-4" markdown>
<div class="rb-rep-head" markdown="span"><span class="rb-rep-num">4</span>:material-pencil-outline:<span class="rb-rep-name">Design</span></div>
<p class="rb-rep-q">Exactly what will we build?</p>

- Draw it in CAD or a sketch with measurements.
- Check size and fit. Make a parts list. Anything to buy?

<p class="rb-rep-done"><strong>Done when:</strong> someone else could build it from your drawing.</p>
</div>

<div class="rb-rep-backs">
<a href="#step-1">Rules changed → 1</a>
<span>Loop back after Step 8 (see <a href="#after-step-8-where-do-we-loop-back">below</a>)</span>
<a href="#step-3">New idea → 3</a>
<a href="#step-4">Small fix → 4</a>
</div>

<div class="rb-rep-step rb-ph-learn" id="step-8" markdown>
<div class="rb-rep-head" markdown="span"><span class="rb-rep-num">8</span>:material-refresh:<span class="rb-rep-name">Improve</span></div>
<p class="rb-rep-q">What do we change next?</p>

- List changes, each tied to a failure.
- Change only 1–2 things at a time so you know what helped.

<p class="rb-rep-done"><strong>Done when:</strong> change list written; loop-back step chosen.</p>
</div>

<div class="rb-rep-step rb-ph-learn" id="step-7" markdown>
<div class="rb-rep-head" markdown="span"><span class="rb-rep-num">7</span>:material-clipboard-check-outline:<span class="rb-rep-name">Evaluate</span></div>
<p class="rb-rep-q">What worked, what failed, and why?</p>

- Mark each goal met or not met.
- Ask "why?" until you reach a cause you can fix.

<p class="rb-rep-done"><strong>Done when:</strong> every failure has a cause.</p>
</div>

<div class="rb-rep-step rb-ph-build" id="step-6" markdown>
<div class="rb-rep-head" markdown="span"><span class="rb-rep-num">6</span>:material-timer-outline:<span class="rb-rep-name">Test</span></div>
<p class="rb-rep-q">How well does it work?</p>

- Plan first: what to measure, what counts as a pass.
- Run 10+ match-like trials. Record times, success rate, failures. See [Testing & Test Data](testing.md).

<p class="rb-rep-done"><strong>Done when:</strong> every must-have has test data.</p>
</div>

<div class="rb-rep-step rb-ph-build" id="step-5" markdown>
<div class="rb-rep-head" markdown="span"><span class="rb-rep-num">5</span>:material-wrench-outline:<span class="rb-rep-name">Build</span></div>
<p class="rb-rep-q">Can we make the next version?</p>

- Build from the CAD. Label it: Intake v1, v2, v3.
- Write or update the code that runs it.

<p class="rb-rep-done"><strong>Done when:</strong> it runs on the robot and is labeled.</p>
</div>

</div>

<div class="rb-rep-doc" markdown>
:material-book-open-variant:
<div markdown>
**Document everything, during every step (not after)**

Each work session gets a notebook entry: **date, who, goal, what happened, next steps.** Save sketches, CAD screenshots, photos, decision matrices and test data, and tag each entry with its step number. This record becomes your portfolio and your team's story for the judges.
</div>
</div>

## Using the process

### After Step 8, where do we loop back?

Pick the smallest loop that fixes it.

<div class="rb-rep-cards3">
<div class="rb-rep-card">
<p class="rb-rep-card-title">Small fix</p>
<p>Works, but misses a goal: too slow, loose, weak grip.</p>
<a class="rb-rep-go" href="#step-4">↩ Back to Step 4: Design</a>
</div>
<div class="rb-rep-card">
<p class="rb-rep-card-title">New idea needed</p>
<p>Even with fixes, the idea can't meet a must-have.</p>
<a class="rb-rep-go" href="#step-3">↩ Back to Step 3: Brainstorm</a>
</div>
<div class="rb-rep-card">
<p class="rb-rep-card-title">Rules or strategy changed</p>
<p>Manual update, new strategy, or scouting changes priorities.</p>
<a class="rb-rep-go" href="#step-1">↩ Back to Step 1: Define</a>
</div>
</div>

### Step 5: prototype or build?

<div class="rb-rep-decide">
<div class="rb-rep-q-box">
<p class="rb-rep-card-title">Is this v2 or later?</p>
<p><strong>Yes</strong> → build the next version from the updated CAD.</p>
</div>
<span class="rb-rep-no">No →</span>
<div class="rb-rep-q-box">
<p class="rb-rep-card-title">Did research find a proven design?</p>
<p><strong>Yes</strong> → build v1 straight from it. No prototype needed.</p>
</div>
<span class="rb-rep-no">No →</span>
<div class="rb-rep-q-box rb-rep-end">
<p class="rb-rep-card-title">Build a quick prototype</p>
<p>Cardboard, wood, 3D prints or spare parts. Prove the idea works, then build v1.</p>
</div>
</div>

### Every workshop

3 hours · 6:00–9:00 PM

<div class="rb-rep-workshop">
<div class="rb-rep-bar"><span style="flex:10"></span><span style="flex:140"></span><span style="flex:30"></span></div>
<div class="rb-rep-blocks">
<div><p class="rb-rep-card-title">1 · Open <small>6:00–6:10 · 10 min</small></p><p>Leads share their step, today's tasks and blockers.</p></div>
<div><p class="rb-rep-card-title">2 · Work <small>6:10–8:30 · 2 hr 20 min</small></p><p>Subgroups work their tasks. The design crew records test data; Marketing captures photos and media.</p></div>
<div><p class="rb-rep-card-title">3 · Close <small>8:30–9:00 · 30 min</small></p><p>Clean up. Mark tasks done, in progress or blocked. Publish design summaries.</p></div>
</div>
</div>

<div class="rb-rep-changes" markdown>
**Design changes: tell who's affected, then document it!**

<div class="rb-rep-two" markdown>
<div markdown>**Talk to who it affects.** If a change touches mechanical, electrical or software, loop in those crews directly.</div>
<div markdown>**Post a summary in the Design Slack channel:** what changed, why, test results, next step. Anyone who missed it can catch up there.</div>
</div>

The full process and an example summary are in [Design Reviews & Changes](../team-operations/design-changes.md).
</div>

### Habits of good engineers

<div class="rb-rep-habits" markdown>
<div markdown>:material-gauge:<div markdown>**Measure, don't guess**<br>Decide with test data, not opinions.</div></div>
<div markdown>:material-numeric-1-circle-outline:<div markdown>**One change at a time**<br>So you know what actually helped.</div></div>
<div markdown>:material-cube-outline:<div markdown>**Cheap before costly**<br>COTS before custom. 3D prints before metal.</div></div>
<div markdown>:material-ruler:<div markdown>**Check fit early**<br>Size, weight and wiring, in CAD first.</div></div>
<div markdown>:material-tag-outline:<div markdown>**Label every version**<br>v1, v2, v3. Keep old data to show progress.</div></div>
<div markdown>:material-pencil-outline:<div markdown>**Write it down now**<br>If it isn't documented, it didn't happen.</div></div>
</div>

<div class="rb-rep-goals">
<span class="rb-rep-goals-label">Write goals you can test:</span>
<span class="rb-rep-weak"><strong>Weak:</strong> "The intake should be fast."</span>
<span class="rb-rep-strong"><strong>Strong:</strong> "Grabs a game piece in under 1 sec, 9 of 10 tries."</span>
</div>

### Where to look for ideas (Step 2)

- **Community:** [Chief Delphi](https://www.chiefdelphi.com/) · FRC Open Alliance (teams posting build threads on Chief Delphi) · [FRCDesign.org](https://frcdesign.org/) · [The Blue Alliance](https://www.thebluealliance.com/) · Robot in 3 Days · Behind the Bumpers
- **Parts:** REV, AndyMark, WCP, CTRE, ThriftyBot. Their links are in [Common Links](../team-operations/common-links.md#parts-vendors).

## Related pages

- [Testing & Test Data](testing.md)
- [Design Reviews & Changes](../team-operations/design-changes.md)
