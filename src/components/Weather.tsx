import { useEffect, useState } from "react";

interface LocationData {
  city: string;
  region: string;
  country_name: string;
  latitude: number;
  longitude: number;
}

export default function Content() {
  const [data, setData] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const res = await fetch("https://ipwho.is/");
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Lỗi khi lấy vị trí:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLocation();
  }, []);

  if (loading) return <p>Đang xác định vị trí tương đối...</p>;
  if (!data) return <p>Không lấy được vị trí.</p>;

  return (
    <div className="p-4 border rounded-xl bg-white/70 shadow-md">
      <h3 className="text-lg font-bold mb-2">Vị trí tương đối:</h3>
      <p>
        {data.city}, {data.region}, {data.country_name}
      </p>
      <p>Latitude: {data.latitude}</p>
      <p>Longitude: {data.longitude}</p>
    </div>
  );
}
