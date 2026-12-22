import Image from "next/image";
import { CarGame } from "./CarGame";
import { Contours } from "./Contours";
import { FlightPath } from "./FlightPath";
import { PlayGame } from "./PlayGame";
import { TalkToMe } from "./TalkToMe";

// Checked at build time, so the button only appears once the keys are set.
const voiceReady = Boolean(
  process.env.ELEVENLABS_API_KEY && process.env.ELEVENLABS_AGENT_ID,
);

export default function Home() {
  return (
    <main>
      <header>
        <div>
          <h1>Rajat Kaliani</h1>
          <p>
            I’m a CS student at UC Irvine. Most recently I interned on the Elastic
            Block Store team at AWS in Seattle, where I built a C++ engine to
            replace the 108 Bash scripts that set up EBS storage hosts.
          </p>
          <p>
            I’m looking for internships and research positions for Fall 2027 and
            Spring 2028 in AI safety and security (frontier model evals, AI
            control), infrastructure, systems, and health AI.
          </p>
          <p className="links">
            <a href="mailto:kaliani.rajat@gmail.com">kaliani.rajat@gmail.com</a>
            <a href="https://github.com/rajatkaliani">GitHub</a>
            <a href="https://linkedin.com/in/rajat-kaliani">LinkedIn</a>
            <a href="/RajatKalianiResume.pdf">Résumé</a>
          </p>
          {voiceReady && <TalkToMe />}
        </div>
        <Image src="/headshot.png" alt="Rajat Kaliani" width={120} height={160} preload />
      </header>

      <section>
        <h2>Work</h2>

        <article>
          <h3>Amazon Web Services, Elastic Block Store</h3>
          <p className="when">SDE intern, Seattle. Fall 2026</p>
          <p>
            Setting up a new type of EBS storage host meant writing more Bash on
            top of 108 separate scripts. I built an engine to replace them with
            one set of validated templates. It runs in four stages and stops at
            the first one that fails.
          </p>
          {/* TODO(Rajat): add one real mismatch the harness caught between the
              engine and the old Bash, and what you did about it. */}
          <p>
            The risky part was the switch, because the engine had to do what the
            old scripts did. I designed a test harness that runs both on sandboxed
            EC2 hosts and compares the
            results before anything moves to production.
          </p>
          <p>
            Along the way I found a way to cut reboots during setup by 66%, worth
            an estimated $1.4M+ a year in fleet capacity.
          </p>
        </article>

        <article>
          <h3>GoodRx</h3>
          <p className="when">Software engineering intern, Santa Monica. June to September 2026</p>
          {/* TODO(Rajat): name the microservices and say what each one did. */}
          <p>
            I worked on Apple Wallet coupons: a couple of the microservices behind
            the feature, and the work connecting the React coupon pages to the
            Go/gRPC service that generates the passes. The feature passed 1M uses
            in its first 40 days, with a 12.33% click-through rate.
          </p>
          <p>
            I also got layout shift on mobile pages down from 0.13 to 0.01, and
            built a body-composition scanner with the Prism SDK.
          </p>
        </article>

        <article>
          <h3>KBR / NASA, TOWR-S program</h3>
          <p className="when">Software engineering intern, remote. March to June 2026</p>
          <p>
            I built Python pipelines that bring satellite data into AWIPS, the
            system forecasters use at 156 Weather Forecast Offices, and GitLab CI
            checks for the satellite prediction models they rely on. I also made
            tools for viewing the paths and coverage of 400+ satellites, and
            contributed to{" "}
            <a href="https://vlab.noaa.gov/web/towr-s/vusat">VuSat</a>.
          </p>
        </article>

        <article>
          <h3>Cadomi.ai</h3>
          <p className="when">Software engineering intern, Costa Mesa. December 2025 to March 2026</p>
          <p>
            Built an MCP backend that reads a team’s pull requests to help plan
            sprints, and sends the results to Jira, Slack, and Figma.
          </p>
        </article>

        <h3 className="also">Also</h3>
        <ul>
          <li>
            <b>Commit the Change</b>: full-stack work on a patient management
            system for a community health center. 2025 to present
          </li>
          <li>
            <b>Blockchain at UCI</b>: lead developer on a tool that scores how
            Reddit feels about crypto assets. 2025 to present
          </li>
          <li>
            <b>Teachrity AI</b>: built a RAG pipeline that matches lessons to
            K-12 curriculum standards. Wrote the parallel scraper that feeds it
            (BeautifulSoup into MongoDB) and tuned retrieval so the model cites
            the right standard. 2025
          </li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <ul>
          <li>
            <b>Diabetic retinopathy classifier</b>: a CNN that grades retinal scans
            into four severity levels. Averaged 82% accuracy across 5-fold
            cross-validation. An experiment, not a deployed tool.
          </li>
          <li>
            <b>Search engine</b>: full-text search over 53,792 web pages on a
            custom inverted index with binary postings. Ranks with TF-IDF, boosts
            exact two- and three-word phrases and words that sit close together,
            then blends in PageRank. SimHash fingerprints filter out near-duplicate
            pages.
          </li>
          <li>
            <b>Block Agent Spaces</b>: a Java Fabric mod that turns Minecraft into a
            control plane for coding agents. It runs a loopback HTTP bridge that
            exposes agent, ticket, and graph state with an ordered event feed.
            Python adapters poll the feed from a saved cursor, so a restart never
            runs the same job twice. A request to the lead agent, Goat, opens a
            ticket, and an adapter runs Codex on it in a sandbox, on its own Git
            worktree and branch. The adapter then runs the tests, rejects unsafe
            changes like secrets and symlinks, and commits locally before the
            ticket can reach review. Nothing merges or pushes on its own. Agents,
            tickets, and commits are linked in a searchable, force-directed
            knowledge graph.
          </li>
          <li>
            <b>WebShield</b>: a Chrome extension and FastAPI service that
            statically scan a page’s HTML, CSS, and JavaScript for deceptive UI and
            risky code, like clickjacking overlays, fake links, obfuscated scripts,
            and crypto miners. Findings are scored by severity, and suspicious
            elements are highlighted on the page.{" "}
            <a href="https://youtu.be/4--ddW2lfLc">Watch the demo</a>
          </li>
          <li>
            <b>City Drive</b>: a small three.js driving game. Don’t hit the
            potholes. <PlayGame />
          </li>
        </ul>
      </section>

      <section>
        <h2>Research</h2>
        <ul>
          <li>
            <b>AI in Science Institute, UC Irvine</b>: fine-tuning models on{" "}
            <a href="https://circadiomics.igb.uci.edu/">CircadiOmics</a> to study
            how sleep, diet, and exercise change gene expression.
            2026 to present
          </li>
          <li>
            <b>Pechmann Research Lab, UC Irvine</b>: built a Python tool to
            evaluate how 400+ commercial chatbots behave, and wrote a guide to 20+
            ways they fail. 2025
          </li>
        </ul>
      </section>

      <section>
        <h2>Outside of work</h2>
        <p>
          I fly drones, hike, and look for good Mexican and Thai food.
        </p>
        <figure>
          <Image
            src="/san-francisco.jpg"
            alt="San Francisco skyline and the Bay Bridge under low clouds, seen from the air"
            width={1360}
            height={765}
            sizes="(max-width: 720px) 100vw, 680px"
          />
          <figcaption>San Francisco and the Bay Bridge, from my drone.</figcaption>
        </figure>
      </section>

      <footer>B.S. Computer Science, UC Irvine, June 2028. GPA 3.73</footer>
      <Contours />
      <FlightPath />
      <CarGame />
    </main>
  );
}
