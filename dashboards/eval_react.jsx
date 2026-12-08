
import React, { useState } from "react";
import { Controls, useQuery } from "@malloyyo/dashboard";

export default function Dashboard({ dashboard, givens }) {
    const { rows, loading } = useQuery({
        query: "evaluation",
        givens
    });

    const [hover, setHover] = useState(null);

    return (
        <div style={{ padding: 24 }}>
            <h1>Which model provides more reliable alerts?</h1>
            <p>Model A: 10 minutes | Model B: 25 minutes</p>

            <Controls />

            {loading && <p>Loading...</p>}

            {(rows || []).map((r) => (
                <div
                    key={r.origin}
                    style={{ margin: "24px 0", maxWidth: 800 }}
                    onMouseEnter={() => setHover(r)}
                    onMouseLeave={() => setHover(null)}
                >
                    <h3>{r.origin}</h3>

                    <p>Model A: {(r.precision_a * 100).toFixed(2)}%</p>

                    <div style={{
                        width: `${r.precision_a * 100}%`,
                        height: 25,
                        background: "#9ca3af"
                    }} />

                    <p>Model B: {(r.precision_b * 100).toFixed(2)}%</p>

                    <div style={{
                        width: `${r.precision_b * 100}%`,
                        height: 25,
                        background: "#2563eb"
                    }} />
                </div>
            ))}

            <hr />

            {hover ? (
                <p>
                    Airport: {hover.origin} |
                    Flights: {hover.evaluated_flights.toLocaleString()} |
                    Model B improvement: {(hover.precision_gap * 100).toFixed(2)} percentage points
                </p>
            ) : (
                <p>Hover over an airport to see more information.</p>
            )}
        </div>
    );
}
