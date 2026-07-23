"use client";

import { useMemo, useState } from "react";
import {
  dashboardSnapshots,
  getDashboardSnapshot,
  movementEvents,
  organizationTree,
  reviewItems,
} from "../data/hr-dashboard-data.js";
import styles from "./dashboard.module.css";

function Metric({ label, value, detail, accent = false }) {
  return <article className={`${styles.metric} ${accent ? styles.accent : ""}`}><p>{label}</p><strong>{value}</strong><span>{detail}</span></article>;
}

function signed(value) {
  return `${value > 0 ? "+" : ""}${value}`;
}

export default function Dashboard() {
  const [month, setMonth] = useState("2026-06-30");
  const snapshot = useMemo(() => getDashboardSnapshot(month), [month]);
  const monthlyEvents = movementEvents.filter((event) => event.date.startsWith(month.slice(0, 7)));

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div><p>INTERNAL · MVP</p><h1>월간 HR 리포트</h1><span>SAP 인사정보 기반 C-Level 인력 현황</span></div>
        <label>조회 월<select value={month} onChange={(event) => setMonth(event.target.value)}>{dashboardSnapshots.map((item) => <option key={item.month} value={item.month}>{item.label}</option>)}</select></label>
      </header>

      <section className={styles.content}>
        <div className={styles.sectionTitle}><div><p>MONTH-END SNAPSHOT</p><h2>{snapshot.label} 인력 현황</h2></div><span>기준일 {snapshot.month} · 공개일 익월 1일</span></div>

        <section className={styles.metrics}>
          <Metric label="현원" value={`${snapshot.adjustedHeadcount}명`} detail={`SAP 원본 ${snapshot.rawHeadcount}명`} accent />
          <Metric label="전체 TO" value={`${snapshot.totalTo}명`} detail="조직별 TO 합계" />
          <Metric label="TO 대비 인원차이" value={`${signed(snapshot.headcountGap)}명`} detail="현원 - TO" />
          <Metric label="TO 대비 비율" value={`${snapshot.toRate}%`} detail="현원 ÷ TO × 100" />
          <Metric label="장기휴직 검토" value={`${snapshot.reviewedLongLeaveExclusions}건`} detail="피플팀 검토 후 제외" />
        </section>

        <section className={styles.panel}>
          <div className={styles.panelTitle}><div><p>ORGANIZATION CAPACITY</p><h2>조직별 TO 및 현원</h2></div><span>장기휴직 검토 결과 반영</span></div>
          <div className={styles.tableWrap}><table><thead><tr><th>대조직</th><th>중조직</th><th>TO</th><th>현원</th><th>차이</th><th>비율</th></tr></thead><tbody>{snapshot.teams.map((team) => <tr key={team.code}><td>{team.division}</td><td><strong>{team.team}</strong><small>{team.part}</small></td><td>{team.to}</td><td>{team.adjustedHeadcount}</td><td className={team.headcountGap < 0 ? styles.negative : styles.positive}>{signed(team.headcountGap)}</td><td>{team.toRate}%</td></tr>)}</tbody></table></div>
        </section>

        <div className={styles.columns}>
          <section className={styles.panel}><div className={styles.panelTitle}><div><p>ORGANIZATION TREE</p><h2>조직 및 역할</h2></div></div><div className={styles.tree}>{organizationTree.map((division) => <article key={division.division}><h3>{division.division}</h3>{division.teams.map((team) => <div key={team.team}><strong>{team.team}</strong><span>{team.part}</span><small>{team.role}</small></div>)}</article>)}</div></section>
          <section className={styles.panel}><div className={styles.panelTitle}><div><p>PEOPLE TEAM CHECK</p><h2>장기휴직 검토</h2></div><span>수기 확인 항목</span></div><div className={styles.review}>{reviewItems.slice(0, snapshot.reviewedLongLeaveExclusions).map((item) => <article key={item.recordId}><div><strong>{item.recordId}</strong><span>{item.organization}</span></div><div><b>{item.status}</b><small>{item.outcome}</small></div></article>)}</div><p className={styles.notice}>휴직 및 퇴직 사유는 민감 정보이므로 이 MVP에는 표시하지 않습니다.</p></section>
        </div>

        <section className={styles.panel}><div className={styles.panelTitle}><div><p>MONTHLY MOVEMENTS</p><h2>월별 변동사항</h2></div><span>{monthlyEvents.length}건</span></div><div className={styles.movements}>{monthlyEvents.length ? monthlyEvents.map((event) => <article key={`${event.date}-${event.recordId}`}><time>{event.date}</time><b>{event.type}</b><strong>{event.recordId}</strong><span>{event.organization}</span></article>) : <p>해당 월의 입사·퇴직·조직 변동이 없습니다.</p>}</div></section>
      </section>
    </main>
  );
}
