import work from '/WorkingBunny.png';
import knowledge from '/knowledge_bunny.png';
import fitness from '/fitness_bunny.png';
import health from '/health_bunny.png';

function Badge({ image, name, counter }) {
  return (
    <div>
      <div className="hover-3d">
        <figure className="w-60 rounded-xl border-2 border-warning">
          <img src={image} />
        </figure>

        {/* 8 empty divs needed for the 3D effect */}
        <div></div>
        <div className="flex justify-center">
          <span className="mt-8 text-rotate text-neutral font-bold text-3xl duration-6000">
            <span className="justify-items-center">
              <span>{name}</span>
              <span>{counter}</span>
            </span>
          </span>
        </div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </div>
  );
}
export default function Achievements() {
  // const categories = useLiveQuery(() => db.categories.toArray());

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-8 p-4">
        <div className="hero min-h-[30vh] bg-base-200 rounded-box">
          <div className="hero-content text-center">
            <div className="max-w-md">
              <h1 className="text-5xl font-bold">Achievements</h1>
              <p className="py-6">
                Every day counts. For each habit you complete, Carroty gains
                experience and grows stronger, smarter, richer, ...
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <Badge name="Work" counter={30} image={work} />
          <Badge name="Knowledge" counter={40} image={knowledge} />
          <Badge name="Fitness" counter={67} image={fitness} />
          <Badge name="Health" counter={20} image={health} />
        </div>
      </div>
    </>
  );
}
