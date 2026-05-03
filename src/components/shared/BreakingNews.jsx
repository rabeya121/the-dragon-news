import Marquee from "react-fast-marquee";

const news =[
  {
      _id: '1',
    title: 'Breaking News: Major Event Unfolds in the City.',
  },
  {
        _id: '2',
    title: 'Breaking News: Local Team Wins Championship.',
  },
  {
        _id: '3',
    title: 'Breaking News: Severe Storms Expected Tomorrow.',
  },
];

const BreakingNews = () => {
  return (
    <div className="flex justify-between gap-2 items-center bg-gray-200 py-4 px-2 container mx-auto">
      <button className="btn bg-red-500">Latest News</button>
      <Marquee pauseOnHover={true} speed={50} gradient={false}>
      {news.map(n=> {
        return <span key={n._id}>{n.title}</span>
      })}
      </Marquee>
    </div>
  );
};

export default BreakingNews;
