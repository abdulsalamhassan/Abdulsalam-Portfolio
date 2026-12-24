import type { DiagramLayer } from "@/lib/data";

export function ArchitectureDiagram({ layers }: { layers: DiagramLayer[] }) {
  return (
    <ol className="diagram">
      {layers.map((layer) => (
        <li key={layer.label} className={`diagram-layer ${layer.highlight ? "is-key" : ""}`}>
          <p className="diagram-label">{layer.label}</p>
          <ul className="diagram-nodes">
            {layer.nodes.map((node) => (
              <li key={node} className="diagram-node">
                {node}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
