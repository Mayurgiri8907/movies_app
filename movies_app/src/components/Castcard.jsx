const Castcard = ({ name, role, img }) => {
  return (
    <div className="mb-5 min-w-[120px] bg-slate-900 rounded-lg p-3 text-center">
      <img
        src={img}
        alt={name}
        className="w-20 h-20 rounded-full mx-auto object-cover"
      />
      <h4 className="text-sm font-medium mt-2">{name}</h4>
      <p className="text-xs text-gray-400">{role}</p>
    </div>
  );
};

export default Castcard;
