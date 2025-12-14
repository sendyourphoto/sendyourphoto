import ResultClient from "../components/ResultClient";

export default function ResultPage({
  searchParams,
}: {
  searchParams: { img?: string; thumb?: string };
}) {
  const img = searchParams?.img ? decodeURIComponent(searchParams.img) : "";
  const thumb = searchParams?.thumb ? decodeURIComponent(searchParams.thumb) : "";

  return <ResultClient img={img} thumb={thumb} />;
}
