import { MockWindow } from "./MockWindow";

const stats = [
    { value: "12", label: "Projects with an active period" },
    { value: "3", label: "Projects in their first year" },
    { value: "0", label: "Plots missing baseline" },
    { value: "5", label: "Plots missing irrigation" },
];

const projects = [
    {
        name: "Project Andes",
        basin: "Basin A",
        due: "29 days left",
        progress: 100,
        label: "210% of target",
        reliability: "100%",
    },
    {
        name: "Project Litoral",
        basin: "Basin B",
        due: "180 days left",
        progress: 76,
        label: "76% of target",
        reliability: "98%",
    },
    {
        name: "Project Cuyo",
        basin: "Basin C",
        due: "210 days left",
        progress: 42,
        label: "42% of target",
        reliability: "100%",
    },
    {
        name: "Project Pampa",
        basin: "Basin A",
        due: "333 days left",
        progress: 18,
        label: "18% of target",
        reliability: "96%",
    },
];

export function ImpactTrackerMock() {
    return (
        <MockWindow title="M&M · project health">
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="rounded-lg border border-line p-3">
                            <p className="font-serif text-3xl leading-none">{stat.value}</p>
                            <p className="mt-1.5 text-[11px] leading-snug text-muted">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="min-w-0 overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-[13px]">
                        <thead>
                            <tr className="border-b border-line font-mono text-[10px] text-muted uppercase">
                                <th className="py-2 pr-3 font-normal">Project</th>
                                <th className="py-2 pr-3 font-normal">Next report</th>
                                <th className="py-2 pr-3 font-normal">Water benefit vs target</th>
                                <th className="py-2 font-normal">Reliability</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((project) => (
                                <tr
                                    key={project.name}
                                    className="border-b border-line last:border-b-0"
                                >
                                    <td className="py-2.5 pr-3">
                                        <p className="font-medium">{project.name}</p>
                                        <p className="text-[11px] text-muted">{project.basin}</p>
                                    </td>
                                    <td className="py-2.5 pr-3 text-[12px] text-muted">
                                        {project.due}
                                    </td>
                                    <td className="py-2.5 pr-3">
                                        <div className="h-1.5 w-full max-w-[160px] rounded-full bg-line">
                                            <div
                                                className="h-full rounded-full bg-accent"
                                                style={{ width: `${project.progress}%` }}
                                            />
                                        </div>
                                        <p className="mt-1 font-mono text-[10px] text-muted">
                                            {project.label}
                                        </p>
                                    </td>
                                    <td className="py-2.5">{project.reliability}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </MockWindow>
    );
}
