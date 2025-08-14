import ButtonOne from "../components/Button-1";
import ButtonTwo from "../components/Button-two";
import { HeartBeat } from "../components/icons";

function HomePage() {
  return (
    <main>
      <section className="flex justify-between px-40 mt-32">
        <div className="">
          <div>
            <HeartBeat className="sroke-green-600 w-7 h-7" style={{ color: "green" }} />
            <p className="">Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            <h1 className="mt-5 text-4xl font-semibold">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Reprehenderit, velit
            </h1>
          </div>

          <div className="mt-10">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit, velit <br />{" "}
              adipisicing elit. Reprehenderit, velit{" "}
            </p>

            <div className="flex gap-10">
              <ButtonOne />
              <ButtonTwo />
            </div>
          </div>
        </div>

        <div>
          <img src="/imageDoctor-removebg-preview.png" alt="" />
        </div>
      </section>
    </main>
  );
}

export default HomePage;
