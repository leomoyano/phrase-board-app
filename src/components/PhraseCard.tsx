import { memo } from "react";
import { usePhrasesStore } from "@/store/phrases";

function Card({ id, text }: { id: string; text: string }) {
  const remove = usePhrasesStore((s) => s.remove);
  return (
    <article className="card">
      <p>{text}</p>
      <div className="action-bar">
        <button className="btn-danger" onClick={() => remove(id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}
export default memo(Card);
