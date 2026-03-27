const StatCard = ({ label, value }) => {
  return (
    <div
      className="
        bg-white/5 border border-white/10 rounded-xl p-5
        hover:bg-white/10 hover:-translate-y-1
        transition-all duration-300
      "
    >
      <p className="text-sm text-slate-400">{label}</p>
      <p className="text-2xl font-semibold text-white mt-2">
        {value}
      </p>
    </div>
  );
};

export default StatCard;
