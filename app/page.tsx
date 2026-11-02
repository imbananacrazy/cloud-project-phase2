import BarChart from "./components/bar-chart";
import Header from "./components/header";
import Heatmap from "./components/heatmap";
import PieChart from "./components/pie-chart";
import ScatterPlot from "./components/scatter-plot";

export default function Page() {
  return (
    <div className="w-screen h-screen bg-gray-200 text-black">
      <header className="w-full h-16 fixed top-0">
        <Header />
      </header>
      <main className="w-full h-full pt-16 flex items-center justify-center">
        <div className="h-full w-[60%] flex flex-col p-12 gap-4">
          <h1 className="font-bold text-2xl">Explore Nutritional Insights</h1>
          <div className="flex flex-row justify-between gap-6 w-full pb-16">
            <BarChart />
            <ScatterPlot />
            <Heatmap />
            <PieChart />
          </div>
          <h1 className="font-bold text-2xl">Filters and Data Interaction</h1>
          <div className="flex flex-row gap-4 w-full pb-16">
            <input
              className="w-50 h-10 rounded-md bg-white p-2 border border-gray-300"
              placeholder="Search by Diet Type"
            />
            <select className="w-40 h-10 rounded-md bg-white p-2 border border-gray-300">
              <option value="all">All Diet Types</option>
              <option value="vegan">Vegan</option>
              <option value="keto">Keto</option>
            </select>
          </div>
          <h1 className="font-bold text-2xl">API Data Interaction</h1>
          <div className="flex flex-row w-full gap-4">
            <button className="bg-blue-600 rounded-md flex text-white items-center justify-center py-2 px-4 hover:cursor-pointer">
              Get Nutritional Insights
            </button>
            <button className="bg-green-700 rounded-md flex text-white items-center justify-center py-2 px-4 hover:cursor-pointer">
              Get Recipes
            </button>
            <button className="bg-fuchsia-800 rounded-md flex text-white items-center justify-center py-2 px-4 hover:cursor-pointer">
              Get Clusters
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
