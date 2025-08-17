import Link from "next/link";

export default function Home() {
  return (
    <section className="p-2 xl:p-5 w-full flex flex-col gap-6 max-w-full overflow-x-hidden">
      <div className="bg-[#21222d] w-full h-24 xl:h-14 rounded-2xl xl:flex row1 flex-col xl:flex-row">
        {/* Timer Box */}
        <div className="text-white w-full xl:w-[30%] border-b-2 xl:border-b-0 xl:border-r-2 border-[#2a2b31] py-2 px-4 flex justify-center items-center">
          <p className="text-[12px] sm:text-[15px] xl:text-[18px] text-center break-words">
            <span className="text-2xl xl:text-4xl font-bold">6</span> Days{" "}
            <span className="text-2xl xl:text-4xl font-bold">11</span>Hr{" "}
            <span className="text-2xl xl:text-4xl font-bold">59</span> Min{" "}
            <span className="text-2xl xl:text-4xl font-bold">09</span> Sec{" "}
          </p>
        </div>
        {/* CTA & Rocket */}
        <div className="flex w-full xl:w-[70%] items-center p-2 flex-col xl:flex-row">
          <div className="w-full xl:w-1/2 text-center xl:text-left">
            <p>
              Your <span className="text-[#a9dfd8]">next</span> level is just{" "}
              <span className="text-[#a9dfd8]">one click away...</span>
            </p>
          </div>
          <div className="flex w-full xl:w-1/2 justify-center xl:justify-start items-center">
            <img
              src="./rocket.png"
              className="h-10 xl:h-auto max-w-full"
              alt="Rocket"
            />
          </div>
        </div>
      </div>

      {/* Row 2 Earning Insights */}
      <div className="row2 flex flex-col xl:flex-row w-full gap-6">
        <div className="w-full xl:w-[70%] py-6 px-4 xl:px-8 bg-[#21222d] rounded-2xl border border-[#a9dfd8] border-t-[#171821]">
          <h3>Earning Insights</h3>
          <p className="text-[#a0a0a0]">Performance Summary</p>
          <div className="flex flex-wrap gap-4 pt-3.5 justify-between items-center">
            {/* Cards */}
            {[
              {
                img: "./first.png",
                amount: "₹ 51,060",
                label: "All Time",
                trend: "+10% from yesterday",
                trendColor: "#FEB95A",
              },
              {
                img: "./second.png",
                amount: "₹ 21,340",
                label: "All time paid",
                trend: "+8% from yesterday",
                trendColor: "#8cb8b4",
              },
              {
                img: "./third.png",
                amount: "₹ 10,162",
                label: "In last 30 Days",
                trend: "+2% from yesterday",
                trendColor: "#d9b4d5",
              },
              {
                img: "./fourth.png",
                amount: "₹ 3,890",
                label: "In last 7 Days",
                trend: "+3% from yesterday",
                trendColor: "#20a9ec",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="card bg-[#171821] p-4 xl:p-6 rounded-2xl flex-1 min-w-[140px]"
              >
                <img
                  className="py-3 max-w-full h-10 mx-auto"
                  src={card.img}
                  alt={card.label}
                />
                <h3>{card.amount}</h3>
                <p className="py-1 text-[13px] xl:text-[15px]">{card.label}</p>
                <p className="text-[12px]" style={{ color: card.trendColor }}>
                  {card.trend}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full xl:w-[30%] py-6 px-4 xl:px-8 bg-[#21222d] rounded-2xl flex flex-col justify-between border border-[#a9dfd8] border-t-[#171821]">
          <div className="flex justify-between items-center">
            <h3>Earning Levels</h3>
            <button className="flex bg-[#171821] justify-center gap-1.5 items-center px-2 rounded-[4px] text-[12px]">
              <p>weekly</p>
              <img className="h-2" src="./arrow.png" alt="arrow" />
            </button>
          </div>
          <div className="w-full flex justify-center">
            <img
              src="./graph-1.png"
              className="max-w-full h-auto"
              alt="Earning Graph"
            />
          </div>
        </div>
      </div>

      {/* Row 3 Rank & Total Earnings */}
      <div className="row2 flex flex-col xl:flex-row w-full gap-6">
        <div className="w-full xl:w-[30%] py-6 px-4 xl:px-8 bg-[#21222d] rounded-2xl flex flex-col justify-between border border-[#a9dfd8] border-t-[#171821]">
          <h3>Your Rank</h3>
          <p className="text-[#a0a0a0]">Among other affiliates</p>
          <h3 className="text-[29px] text-[#8ab4b1] mb-6 font-bold">#6987</h3>
          <div className="flex flex-col gap-3">
            {/* List of people */}
            {[
              {
                img: "./taniya.png",
                name: "Taniya Patyal",
              },
              {
                img: "./piyush.png",
                name: "Piyush Patyal",
              },
              {
                img: "./uttkarsh.png",
                name: "Uttkarsh Singh",
              },
            ].map((person, i) => (
              <div
                key={i}
                className={`flex justify-between items-center ${
                  i === 1 ? "py-2 border-y border-[#2c2d33]" : ""
                }`}
              >
                <div className="flex justify-center items-center gap-1.5">
                  <img
                    src={person.img}
                    className="h-6 w-6 rounded-full"
                    alt={person.name}
                  />
                  <p>{person.name}</p>
                </div>
                <p className="text-[#8ab4b1] font-bold">#6986</p>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full xl:w-[70%] py-6 px-4 xl:px-8 bg-[#21222d] rounded-2xl border border-[#a9dfd8] border-t-[#171821] flex flex-col gap-5">
          <div className="flex justify-between items-center">
            <h3>Total Earning</h3>
            <button className="flex justify-center items-center bg-[#171821] px-2 py-1 rounded-[5px] gap-1 text-[14px]">
              <div className="rounded-full h-2 w-2 bg-[#FCB859]"></div>
              <p>Revenue</p>
            </button>
          </div>
          <div className="object-fill w-full">
            <img
              className="h-full w-full max-w-full"
              src="./graph-2.png"
              alt="Total Earnings Graph"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
