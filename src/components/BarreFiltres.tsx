type BarreFiltresProps = {
  recherche: string;
  categorie: string;
  onRechercheChange: (texte: string) => void;
  onCategorieChange: (categorie: string) => void;
};

export function BarreFiltres({
  recherche,
  categorie,
  onRechercheChange,
  onCategorieChange,
}: BarreFiltresProps) {
  return (
    <div className="filtres">
      <input
        type="search"
        placeholder="Rechercher un produit"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
      />
      <select value={categorie} onChange={(e) => onCategorieChange(e.target.value)}>
        <option value="toutes">Toutes</option>
        <option value="vetements">Vêtements</option>
        <option value="chaussures">Chaussures</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
      </select>
    </div>
  );
}