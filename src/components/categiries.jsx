import { useNavigate, useSearchParams } from 'react-router-dom';

export default function Categories() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const active = params.get('category') || '';
  const cats = ["All", "Electronics", "Audio", "Wearables", "Accessories", "Home", "Beauty", "Sports"];
  const setCat = (c) => {
    const q = new URLSearchParams(params);
    if (c === "All") q.delete('category'); else q.set('category', c);
    navigate(`/products?${q.toString()}`);
  };
  return (
    <div className="container" style={{padding:'12px 0', overflowX:'auto'}}>
      <div className="row" style={{gap:8, flexWrap:'wrap'}}>
        {cats.map(c => (
          <button
            key={c}
            className="btn"
            onClick={() => setCat(c)}
            style={{
              background: active === c ? 'linear-gradient(135deg,#3b82f6,#2563eb)' : undefined,
              color: active === c ? '#0b1020' : undefined,
              borderColor: active === c ? 'transparent' : undefined
            }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
