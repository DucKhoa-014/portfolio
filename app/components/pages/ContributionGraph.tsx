"use client";
import { useMemo, useState } from "react";
import { useAppTheme } from "@/app/providers";
import { github } from "@/app/data/contribution-graph-theme";
import contributionsMap from "@/app/data/github-contributions.json";
import YearButton from "../shared/YearButton";
import { getGitHubYears } from "@/app/utils/calculate-years";

type DayEntry = {
  date: string;
  count: number;
  level: number;
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function ContributionGraph() {
  const [calendarYear, setCalendarYear] = useState<number | undefined>(
    undefined
  );
  const { theme } = useAppTheme();

  const today = 2026;
  const joinYear = Number(process.env.NEXT_PUBLIC_GITHUB_JOIN_YEAR) || 2025;
  const years = getGitHubYears(joinYear);

  const key = calendarYear ? String(calendarYear) : "latest";
  const days: DayEntry[] =
    (contributionsMap as Record<string, DayEntry[]>)[key] ||
    contributionsMap.latest;

  const palette: string[] = theme === "light" ? github.light : github.dark;

  const { weeks, monthLabels, totalCount } = useMemo(() => {
    if (!days || days.length === 0) {
      return {
        weeks: [] as Array<Array<DayEntry | null>>,
        monthLabels: [] as Array<{ weekIndex: number; label: string }>,
        totalCount: 0,
      };
    }

    const total = days.reduce((acc, d) => acc + (d.count || 0), 0);
    const firstParts = days[0].date.split("-").map(Number);
    const firstDate = new Date(
      Date.UTC(firstParts[0], firstParts[1] - 1, firstParts[2])
    );
    const startPad = firstDate.getUTCDay(); // 0 = Sunday

    const padded: Array<DayEntry | null> = [
      ...Array(startPad).fill(null),
      ...days,
    ];
    const grouped: Array<Array<DayEntry | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      grouped.push(padded.slice(i, i + 7));
    }

    const rawLabels: Array<{ weekIndex: number; label: string }> = [];
    grouped.forEach((week, idx) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) return;
      const mIdx = Number(firstValid.date.slice(5, 7)) - 1;
      const label = MONTHS[mIdx] || "";
      const prev = rawLabels[rawLabels.length - 1];
      if (!prev || prev.label !== label) {
        rawLabels.push({ weekIndex: idx, label });
      }
    });

    const filteredLabels = rawLabels.filter((item, idx, arr) => {
      if (idx === 0 && arr[1] && arr[1].weekIndex - item.weekIndex < 3) {
        return false;
      }
      if (idx === arr.length - 1 && grouped.length - item.weekIndex < 3) {
        return false;
      }
      return true;
    });

    return {
      weeks: grouped,
      monthLabels: filteredLabels,
      totalCount: total,
    };
  }, [days]);

  const blockSize = 13;
  const blockMargin = 4;
  const step = blockSize + blockMargin;
  const labelHeight = 22;
  const svgWidth = Math.max(1, weeks.length * step - blockMargin);
  const svgHeight = labelHeight + 7 * step - blockMargin;

  return (
    <div className="flex xl:flex-row flex-col gap-4">
      <div className="dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 p-8 rounded-lg max-w-full overflow-x-auto max-h-fit">
        <div className="flex flex-col gap-2 min-w-fit">
          <svg
            width={svgWidth}
            height={svgHeight}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="block overflow-visible"
            role="img"
            aria-label="GitHub contribution calendar"
          >
            <g className="text-xs fill-current">
              {monthLabels.map((m) => (
                <text
                  key={`${m.label}-${m.weekIndex}`}
                  x={m.weekIndex * step}
                  y={13}
                  fontSize={13}
                >
                  {m.label}
                </text>
              ))}
            </g>

            {weeks.map((week, wIdx) => (
              <g
                key={wIdx}
                transform={`translate(${wIdx * step}, ${labelHeight})`}
              >
                {week.map((day, dIdx) => {
                  if (!day) return null;
                  const lvl = Math.min(4, Math.max(0, day.level || 0));
                  return (
                    <rect
                      key={day.date}
                      x={0}
                      y={dIdx * step}
                      width={blockSize}
                      height={blockSize}
                      rx={2}
                      ry={2}
                      fill={palette[lvl]}
                      stroke={
                        theme === "light"
                          ? "rgba(0,0,0,0.08)"
                          : "rgba(255,255,255,0.04)"
                      }
                      strokeWidth={1}
                    >
                      <title>{`${day.count} contributions on ${day.date}`}</title>
                    </rect>
                  );
                })}
              </g>
            ))}
          </svg>

          <div className="flex items-center justify-between gap-4 text-sm mt-1 flex-wrap">
            <span>
              {calendarYear
                ? `${totalCount} contributions in ${calendarYear}`
                : `${totalCount} contributions in the last year`}
            </span>

            <div className="flex items-center gap-1.5 ml-auto text-xs">
              <span className="mr-1">Less</span>
              {palette.map((color, idx) => (
                <span
                  key={idx}
                  style={{
                    width: blockSize,
                    height: blockSize,
                    backgroundColor: color,
                    borderRadius: 2,
                    display: "inline-block",
                  }}
                />
              ))}
              <span className="ml-1">More</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-start xl:flex-col flex-row flex-wrap gap-2">
        {years.slice(0, 5).map((year) => (
          <YearButton
            key={year}
            year={year}
            currentYear={calendarYear ?? today}
            onClick={() =>
              setCalendarYear(year === calendarYear ? undefined : year)
            }
          />
        ))}
      </div>
    </div>
  );
}
