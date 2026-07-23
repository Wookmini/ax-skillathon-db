const monthKeys = ["2026-04-30", "2026-05-31", "2026-06-30"];

const teamDefinitions = [
  { code: "T01", division: "제품개발실", team: "시스템아키텍처팀", part: "플랫폼기획파트 · 기술로드맵파트", role: "시스템 아키텍처 및 기술 로드맵", to: 17, raw: [16, 16, 16], excluded: [0, 0, 0] },
  { code: "T02", division: "제품개발실", team: "SoC설계팀", part: "디지털설계파트 · 저전력설계파트", role: "디지털 설계 및 저전력 최적화", to: 30, raw: [28, 28, 28], excluded: [0, 1, 1] },
  { code: "T03", division: "제품개발실", team: "IP개발팀", part: "파트 없음", role: "재사용 가능 설계 자산 개발", to: 15, raw: [14, 14, 14], excluded: [0, 0, 0] },
  { code: "T04", division: "설계검증실", team: "검증팀", part: "기능검증파트 · 검증자동화파트", role: "기능 검증 및 자동화", to: 31, raw: [29, 29, 29], excluded: [0, 0, 0] },
  { code: "T05", division: "설계검증실", team: "소프트웨어팀", part: "펌웨어개발파트", role: "펌웨어 개발", to: 23, raw: [22, 22, 21], excluded: [0, 0, 1] },
  { code: "T06", division: "설계검증실", team: "품질신뢰성팀", part: "파트 없음", role: "품질 및 신뢰성 검증", to: 15, raw: [14, 14, 14], excluded: [0, 0, 0] },
  { code: "T07", division: "사업운영담당", team: "제품기획팀", part: "파트 없음", role: "제품 기획 및 포트폴리오 운영", to: 16, raw: [15, 15, 15], excluded: [1, 1, 1] },
  { code: "T08", division: "사업운영담당", team: "고객기술지원팀", previousTeam: "응용기술지원팀", part: "기술지원파트", role: "기술 지원 및 적용 협업", to: 14, raw: [14, 13, 13], excluded: [0, 0, 0] },
  { code: "T09", division: "사업운영담당", team: "공급운영팀", part: "파트 없음", role: "공급 운영 및 생산 협업", to: 12, raw: [11, 11, 11], excluded: [0, 0, 0] },
  { code: "T10", division: "경영지원담당", team: "피플팀", part: "파트 없음", role: "인사 운영 및 조직 지원", to: 13, raw: [13, 13, 13], excluded: [0, 1, 1] },
  { code: "T11", division: "경영지원담당", team: "재무회계팀", part: "파트 없음", role: "재무 및 회계 운영", to: 10, raw: [13, 13, 12], excluded: [0, 0, 0] },
  { code: "T12", division: "경영지원담당", team: "경영기획팀", part: "파트 없음", role: "경영 계획 및 성과 관리", to: 14, raw: [9, 11, 14], excluded: [0, 0, 0] },
];

const rosterGroups = [
  ["D01", "T01", "P01", "ARCH", 8], ["D01", "T01", "P02", "ARCH", 8],
  ["D01", "T02", "P03", "RTL", 14], ["D01", "T02", "P04", "RTL", 14], ["D01", "T03", "P00", "IP", 14],
  ["D02", "T04", "P05", "DV", 15], ["D02", "T04", "P06", "DV", 14], ["D02", "T05", "P07", "FW", 21], ["D02", "T06", "P00", "QR", 14],
  ["D03", "T07", "P00", "PM", 15], ["D03", "T08", "P08", "FAE", 13], ["D03", "T09", "P00", "SCM", 11],
  ["D04", "T10", "P00", "HR", 13], ["D04", "T11", "P00", "FIN", 12], ["D04", "T12", "P00", "STR", 14],
];

const longLeaveIds = new Set(["SYN-034", "SYN-096", "SYN-127", "SYN-167"]);
const regularLeaveIds = new Set(["SYN-024", "SYN-102", "SYN-145", "SYN-181", "SYN-192"]);
const recentHireDates = {
  "SYN-194": "2026-04-12", "SYN-195": "2026-04-20", "SYN-196": "2026-05-12", "SYN-197": "2026-05-26",
  "SYN-198": "2026-06-03", "SYN-199": "2026-06-17", "SYN-200": "2026-06-24",
};

function generatedHireDate(index) {
  const year = 2020 + (index % 6);
  const month = String(1 + ((index * 3) % 12)).padStart(2, "0");
  const day = String(1 + ((index * 7) % 27)).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const syntheticSapRows = rosterGroups.flatMap(([divisionCode, teamCode, partCode, jobCode, count], groupIndex) =>
  Array.from({ length: count }, (_, memberIndex) => {
    const index = rosterGroups.slice(0, groupIndex).reduce((total, group) => total + group[4], 0) + memberIndex + 1;
    const recordId = `SYN-${String(index).padStart(3, "0")}`;
    const leaveType = longLeaveIds.has(recordId) ? "장기휴직" : regularLeaveIds.has(recordId) ? "일반휴직" : "해당없음";
    return {
      snapshotDate: "2026-06-30",
      recordId,
      employmentStatus: leaveType === "해당없음" ? "재직" : "휴직",
      leaveType,
      divisionCode,
      teamCode,
      partCode,
      jobCode,
      hireDate: recentHireDates[recordId] ?? generatedHireDate(index),
    };
  }),
);

export const organizationUnits = teamDefinitions.map(({ raw, excluded, ...unit }) => unit);

export const organizationTree = ["제품개발실", "설계검증실", "사업운영담당", "경영지원담당"].map((division) => ({
  division,
  teams: teamDefinitions
    .filter((unit) => unit.division === division)
    .map((unit) => ({ team: unit.team, part: unit.part, role: unit.role })),
}));

export const movementEvents = [
  { date: "2026-04-12", type: "입사", recordId: "SYN-194", organization: "D04-T12", note: "" },
  { date: "2026-04-20", type: "입사", recordId: "SYN-195", organization: "D04-T12", note: "" },
  { date: "2026-05-01", type: "조직명 변경", recordId: "T08", organization: "응용기술지원팀 → 고객기술지원팀", note: "" },
  { date: "2026-05-12", type: "입사", recordId: "SYN-196", organization: "D04-T12", note: "" },
  { date: "2026-05-21", type: "퇴직", recordId: "SYN-201", organization: "D03-T08", note: "" },
  { date: "2026-05-26", type: "입사", recordId: "SYN-197", organization: "D04-T12", note: "" },
  { date: "2026-06-03", type: "입사", recordId: "SYN-198", organization: "D04-T12", note: "" },
  { date: "2026-06-11", type: "퇴직", recordId: "SYN-202", organization: "D02-T05", note: "" },
  { date: "2026-06-17", type: "입사", recordId: "SYN-199", organization: "D04-T12", note: "" },
  { date: "2026-06-22", type: "퇴직", recordId: "SYN-203", organization: "D04-T11", note: "" },
  { date: "2026-06-24", type: "입사", recordId: "SYN-200", organization: "D04-T12", note: "" },
];

export const reviewItems = [
  { recordId: "SYN-034", organization: "D01-T02", status: "장기휴직", outcome: "현원 제외" },
  { recordId: "SYN-096", organization: "D02-T05", status: "장기휴직", outcome: "현원 제외" },
  { recordId: "SYN-127", organization: "D03-T07", status: "장기휴직", outcome: "현원 제외" },
  { recordId: "SYN-167", organization: "D04-T10", status: "장기휴직", outcome: "현원 제외" },
];

function teamSnapshot(unit, monthIndex) {
  const rawHeadcount = unit.raw[monthIndex];
  const reviewedLongLeaveExclusions = unit.excluded[monthIndex];
  const adjustedHeadcount = rawHeadcount - reviewedLongLeaveExclusions;
  const headcountGap = adjustedHeadcount - unit.to;
  return {
    ...unit,
    team: monthIndex === 0 && unit.previousTeam ? unit.previousTeam : unit.team,
    rawHeadcount,
    reviewedLongLeaveExclusions,
    adjustedHeadcount,
    headcountGap,
    toRate: Number(((adjustedHeadcount / unit.to) * 100).toFixed(1)),
  };
}

export function getDashboardSnapshot(month) {
  const monthIndex = monthKeys.indexOf(month);
  if (monthIndex === -1) throw new Error(`Unknown snapshot month: ${month}`);

  const teams = teamDefinitions.map((unit) => teamSnapshot(unit, monthIndex));
  const rawHeadcount = teams.reduce((total, unit) => total + unit.rawHeadcount, 0);
  const adjustedHeadcount = teams.reduce((total, unit) => total + unit.adjustedHeadcount, 0);
  const totalTo = teams.reduce((total, unit) => total + unit.to, 0);
  const headcountGap = adjustedHeadcount - totalTo;
  return {
    month,
    label: new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" }).format(new Date(`${month}T00:00:00`)),
    rawHeadcount,
    adjustedHeadcount,
    totalTo,
    headcountGap,
    toRate: Number(((adjustedHeadcount / totalTo) * 100).toFixed(1)),
    reviewedLongLeaveExclusions: teams.reduce((total, unit) => total + unit.reviewedLongLeaveExclusions, 0),
    teams,
  };
}

export const dashboardSnapshots = monthKeys.map((month) => getDashboardSnapshot(month));
