'use client'

import { useEffect, useRef } from 'react'
import { mountWalkthrough } from './walkthrough'
import './walkthrough.css'

export default function CodexWalkthrough() {
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (container.current) return mountWalkthrough(container.current)
  }, [])
  return (
    <div ref={container} className="codex-walkthrough w-full max-w-5xl mx-auto">
      <img
        className="mx-auto my-4 dark:invert"
        width="60"
        height="58"
        src="/images/perturbseqr-logo.png"
        alt="Perturb-Seqr"
      />
      <section
        aria-label="Codex walkthrough"
        className="card w-full shadow-2xl bg-base-100"
      >
        <div className="card-body p-4 md:p-6">
          <div className="replay-heading">
            <h1 className="text-lg font-semibold">Codex walkthrough</h1>
            <button id="copy" className="btn btn-neutral btn-sm" type="button">
              <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
              <span>Copy setup prompt</span>
            </button>
          </div>
          <div id="window" className="app-window">
            <aside className="rail" aria-label="Illustrated Codex sidebar">
              <div className="railhead">
                <div className="lights" aria-hidden="true">
                  <b></b>
                  <b></b>
                  <b></b>
                </div>
                <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M9 3v18" />
                </svg>
              </div>
              <div className="railitems">
                <span>
                  <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                    <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
                  </svg>
                  New chat
                </span>
                <span>
                  <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                    <path d="m21 21-4.34-4.34" />
                    <circle cx="11" cy="11" r="8" />
                  </svg>
                  Search
                </span>
                <div className="railgroup">Projects</div>
                <span>
                  <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                    <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
                  </svg>
                  perturbseqr-analysis
                </span>
                <div className="railthread">
                  <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
                  </svg>
                  Find signature matches
                </div>
              </div>
              <div className="railfoot">
                <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                  <circle cx="12" cy="12" r="3" />
                </svg>{' '}
                Settings
              </div>
            </aside>
            <div className="desk">
              <div className="apptop">
                <div className="mobile-lights lights">
                  <b></b>
                  <b></b>
                  <b></b>
                </div>
                <img src="/agent-demo/codex.png" alt="" />{' '}
                <strong>Codex</strong>
                <span className="crumb">/</span>
                <span className="threadname">Find signature matches</span>
                <svg
                  aria-hidden="true"
                  className="icon topright"
                  viewBox="0 0 24 24"
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M15 3v18" />
                </svg>
              </div>
              <div className="split">
                <div className="thread">
                  <div id="stream" className="stream">
                    <div className="messages">
                      <div id="user1" className="user-message"></div>
                      <details id="setupWork" className="setup-trace">
                        <summary>Set up Perturb-Seqr</summary>
                        <code>
                          curl -fsSL
                          https://perturbseqr.maayanlab.cloud/llms.txt
                        </code>
                        <code>Read Perturb-Seqr’s SKILL.md</code>
                        <code>
                          codex mcp add perturbseqr --url
                          https://perturbseqr.maayanlab.cloud/mcp
                        </code>
                      </details>
                      <div id="setupDone" className="agent-message">
                        Perturb-Seqr is ready. I can search your gene sets and
                        open the results here.
                      </div>
                      <div id="user2" className="user-message">
                        <a
                          className="attachment"
                          href="https://raw.githubusercontent.com/MaayanLab/PerturbSeqr/main/src/app/example.json"
                        >
                          <svg
                            aria-hidden="true"
                            className="icon"
                            viewBox="0 0 24 24"
                          >
                            <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                            <path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
                            <path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
                          </svg>
                          GSE48328 · 265 up / 235 down
                        </a>
                        <span id="question"></span>
                      </div>
                      <div id="queryWork" className="work-line">
                        <svg
                          aria-hidden="true"
                          className="icon"
                          viewBox="0 0 24 24"
                        >
                          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
                        </svg>
                        <span>
                          Called <code>paired_gene_set_search</code>
                        </span>
                      </div>
                      <div id="linkWork" className="work-line">
                        <svg
                          aria-hidden="true"
                          className="icon"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                          <path d="M2 12h20" />
                        </svg>
                        <span>Opened Perturb-Seqr in Browser</span>
                      </div>
                      <div id="findings" className="agent-message">
                        <p>
                          Across all libraries, the top mimicker by p-value is{' '}
                          <strong>dexamethasone</strong> in CREEDS Chem
                          (GSE34313). It recovers the input drug in a different
                          study.
                        </p>
                        <p>
                          The top reverser by p-value is{' '}
                          <strong>strophanthidin</strong> in LINCS L1000 CP. In
                          HT29 cells, 48 genes changed in the opposite
                          direction.
                        </p>
                        <a className="chart-link" data-result>
                          Explore the enrichment bar charts
                        </a>
                      </div>
                    </div>
                  </div>
                  <div id="welcome">
                    <img src="/agent-demo/codex.png" alt="" />
                    <div>What should we work on?</div>
                  </div>
                  <div className="compose-block">
                    <div className="composer">
                      <div id="draft"></div>
                      <div className="composer-tools">
                        <svg
                          aria-hidden="true"
                          className="icon"
                          viewBox="0 0 24 24"
                        >
                          <path d="M5 12h14" />
                          <path d="M12 5v14" />
                        </svg>
                        <span className="mode">Agent</span>
                        <svg
                          aria-hidden="true"
                          className="icon"
                          viewBox="0 0 24 24"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                        <span className="send">
                          <svg
                            aria-hidden="true"
                            className="icon"
                            viewBox="0 0 24 24"
                          >
                            <path d="m5 12 7-7 7 7" />
                            <path d="M12 19V5" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="scope">
                      <span>
                        <svg
                          aria-hidden="true"
                          className="icon"
                          viewBox="0 0 24 24"
                        >
                          <rect width="20" height="14" x="2" y="3" rx="2" />
                          <line x1="8" x2="16" y1="21" y2="21" />
                          <line x1="12" x2="12" y1="17" y2="21" />
                        </svg>
                        Local
                      </span>
                      <span>
                        <svg
                          aria-hidden="true"
                          className="icon"
                          viewBox="0 0 24 24"
                        >
                          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                        Default permissions
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  id="browser"
                  className="browser"
                  aria-label="Captured production browser pane"
                >
                  <div className="browsertab">
                    <svg
                      aria-hidden="true"
                      className="icon"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                      <path d="M2 12h20" />
                    </svg>
                    Browser
                  </div>
                  <div className="location">
                    <svg
                      aria-hidden="true"
                      className="icon"
                      viewBox="0 0 24 24"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                    <svg
                      aria-hidden="true"
                      className="icon"
                      viewBox="0 0 24 24"
                    >
                      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                      <path d="M21 3v5h-5" />
                    </svg>
                    <a data-result>
                      <svg
                        aria-hidden="true"
                        className="icon"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="16" r="1" />
                        <rect x="3" y="10" width="18" height="12" rx="2" />
                        <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                      </svg>
                      perturbseqr.maayanlab.cloud
                    </a>
                    <a data-result aria-label="Open the live bar charts">
                      <svg
                        aria-hidden="true"
                        className="icon"
                        viewBox="0 0 24 24"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </a>
                  </div>
                  <a
                    id="web-screen"
                    className="web-screen"
                    data-result
                    aria-label="Explore these bar charts in Perturb-Seqr"
                  >
                    <img
                      id="capture"
                      src="/agent-demo/bar-graphs.webp"
                      alt="Production bar charts for the GSE48328 dexamethasone query across all Perturb-Seqr libraries, with separate charts for each library."
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="player">
            <button
              id="play"
              className="btn btn-neutral btn-sm btn-square"
              aria-label="Pause walkthrough"
            >
              <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                <rect x="14" y="3" width="5" height="18" rx="1" />
                <rect x="5" y="3" width="5" height="18" rx="1" />
              </svg>
              <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
              </svg>
            </button>
            <div className="chapters join" aria-label="Jump to a chapter">
              <button className="join-item btn btn-sm" data-start="0">
                Set up
              </button>
              <button className="join-item btn btn-sm" data-start="9000">
                Search
              </button>
              <button className="join-item btn btn-sm" data-start="20200">
                Bar graphs
              </button>
            </div>
            <input
              id="time"
              aria-label="Playback position"
              type="range"
              min="0"
              max="34000"
              defaultValue="0"
              step="100"
            />
            <span id="clock">0:00 / 0:34</span>
            <button
              id="replay"
              className="btn btn-ghost btn-sm btn-square"
              title="Replay from the beginning"
              aria-label="Replay from the beginning"
            >
              <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          </div>
          <div className="caption text-sm">
            <span>
              Illustrated Codex session ·{' '}
              <a href="https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE48328">
                GSE48328
              </a>{' '}
              · All libraries
            </span>
            <a data-result>
              Open live bar charts{' '}
              <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
          <div id="copy-fallback" hidden>
            <label htmlFor="copy-value">Setup prompt</label>
            <textarea id="copy-value" readOnly></textarea>
          </div>
        </div>
      </section>
    </div>
  )
}
/* Toolbar icons from Lucide and Feather.
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.


MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
