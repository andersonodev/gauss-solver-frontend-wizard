
import GaussElimination from "@/components/GaussElimination";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Calculadora de Eliminação de Gauss
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Resolva sistemas de equações lineares usando o método de eliminação de Gauss. 
            Insira sua matriz aumentada e veja a solução passo a passo.
          </p>
        </div>
        <GaussElimination />
      </div>
    </div>
  );
};

export default Index;
