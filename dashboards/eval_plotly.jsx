
import React, { useEffect, useRef } from "react";
import Plotly from "plotly.js-dist-min";
import { Controls, useQuery } from "@malloyyo/dashboard";

export default function Dashboard({ dashboard, givens }) {
    const { rows } = useQuery({
        query: "evaluation",
        givens
    });

    const ref = useRef(null);

    useEffect(() => {
        if (!rows || !ref.current) return;

        const data = [
            {
                type: "bar",
                name: "Model A (10 min)",
                x: rows.map(r => r.origin),
                y: rows.map(r => r.precision_a),
                marker: { color: "#9ca3af" },
                customdata: rows.map(r => [
                    r.evaluated_flights,
                    r.precision_gap
                ]),
                hovertemplate:
                    "<b>%{x}</b><br>" +
                    "Precision: %{y:.2%}<br>" +
                    "Flights: %{customdata[0]:,}<br>" +
                    "Model B gain: %{customdata[1]:+.2%}" +
                    "<extra>Model A</extra>"
            },
            {
                type: "bar",
                name: "Model B (25 min)",
                x: rows.map(r => r.origin),
                y: rows.map(r => r.precision_b),
                marker: { color: "#2563eb" },
                customdata: rows.map(r => [
                    r.evaluated_flights,
                    r.precision_gap
                ]),
                hovertemplate:
                    "<b>%{x}</b><br>" +
                    "Precision: %{y:.2%}<br>" +
                    "Flights: %{customdata[0]:,}<br>" +
                    "Model B gain: %{customdata[1]:+.2%}" +
                    "<extra>Model B</extra>"
            }
        ];

        Plotly.react(ref.current, data, {
            barmode: "group",
            xaxis: { title: "Airport" },
            yaxis: {
                title: "Precision",
                tickformat: ".0%",
                range: [0, 1]
            },
            legend: { orientation: "h" }
        }, {
            responsive: true,
            displaylogo: false
        });

    }, [rows]);

    return (
        <div style={{ padding: 24 }}>
            <h1>Which model provides more reliable alerts?</h1>
            <p>Model A: 10 minutes | Model B: 25 minutes</p>

            <Controls />

            <div ref={ref} style={{ height: 450 }} />
        </div>
    );
}
