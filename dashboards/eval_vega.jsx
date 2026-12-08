
import React from "react";
import { Controls, VegaChart } from "@malloyyo/dashboard";

const spec = {
    width: 650,
    height: 300,

    transform: [
        {
            fold: ["precision_a", "precision_b"],
            as: ["model", "precision"]
        }
    ],

    mark: { type: "bar" },

    encoding: {
        x: {
            field: "origin",
            type: "nominal",
            title: "Airport",
            sort: ["LGA", "EWR", "JFK"]
        },

        xOffset: {
            field: "model"
        },

        y: {
            field: "precision",
            type: "quantitative",
            title: "Precision",
            axis: { format: ".0%" },
            scale: { domain: [0, 1] }
        },

        color: {
            field: "model",
            title: "Prediction rule",
            scale: {
                domain: ["precision_a", "precision_b"],
                range: ["#9ca3af", "#2563eb"]
            }
        },

        tooltip: [
            { field: "origin", title: "Airport" },
            {
                field: "precision_a",
                title: "Model A (10 min)",
                format: ".2%"
            },
            {
                field: "precision_b",
                title: "Model B (25 min)",
                format: ".2%"
            },
            {
                field: "precision_gap",
                title: "Improvement",
                format: "+.2%"
            },
            {
                field: "evaluated_flights",
                title: "Flights evaluated",
                format: ","
            }
        ]
    }
};

export default function Dashboard({ dashboard, givens }) {
    return (
        <div style={{ padding: 24 }}>
            <h1>Which model provides more reliable alerts?</h1>
            <p>Model A: 10 minutes | Model B: 25 minutes</p>

            <Controls />

            <VegaChart
                spec={spec}
                query="evaluation"
                givens={givens}
            />
        </div>
    );
}
