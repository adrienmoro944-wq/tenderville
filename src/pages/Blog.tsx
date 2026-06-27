import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-12 py-12">
      <Link to="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-900 mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" /> 홈으로 돌아가기
      </Link>
      
      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <header className="mb-10">
          <div className="flex items-center space-x-4 text-xs font-bold text-slate-500 mb-6 uppercase tracking-wider">
            <span className="bg-indigo-500 text-white px-2 py-1 rounded-full">트렌드 리포트</span>
            <div className="flex items-center">
              <Calendar className="mr-2 h-4 w-4" />
              2026년 10월 24일
            </div>
            <div className="flex items-center">
              <User className="mr-2 h-4 w-4" />
              텐더빌레 팀
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.3] mb-6 break-keep">
            2026 로컬 인플루언서 마케팅: 성공 가능성이 있는 매장 혹은 브랜드를 발견하는 방식이 바뀌었다
          </h1>
          
          <p className="text-xl text-slate-500 leading-relaxed font-medium break-keep">
            소비자들은 더 이상 포털에서 맛집을 검색하거나 TV에 나온 매장을 찾아가지 않습니다. 로컬 크리에이터의 숏폼을 보고 저장하고, 공유하며 방문합니다.
          </p>
        </header>

        <img 
          src="https://i.postimg.cc/W1wvd6hc/Kakao-Talk-20260627-170929321-01.jpg" 
          alt="Creator holding golf tees" 
          className="w-full h-[400px] md:h-[500px] object-cover rounded-3xl mb-12 shadow-sm border border-slate-200"
          referrerPolicy="no-referrer"
        />

        <div className="prose prose-lg prose-indigo max-w-none text-slate-700">
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. 검색에서 숏폼 미디어로의 전환</h2>
          <p className="mb-6 leading-relaxed break-keep">
            과거에는 대형 미디어나 검색 포털에 의존해 동네 상권을 소비했습니다. 하지만 이제 발견의 출발점은 동네 콘텐츠, 즉 '숏폼'으로 완전히 옮겨왔습니다. 매력적인 로컬 크리에이터의 숏폼 하나가 실제 매장 방문으로 이어지는 가장 강력한 동인입니다.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. 기존 소상공인 마케팅의 한계</h2>
          <p className="mb-6 leading-relaxed break-keep">
            대부분의 소상공인은 이 변화에 제대로 올라타지 못하고 있습니다. 조회수와 클릭수만 보여주는 노출 중심의 대형 플랫폼 광고는 실제 매출로 이어졌는지 파악하기 어렵고, 전국 단위 유명 인플루언서를 섭외하기엔 예산과 운영 역량이 턱없이 부족합니다.
          </p>

          <blockquote className="border-l-4 border-indigo-600 pl-6 my-8 italic text-slate-900 font-medium break-keep">
            "광고는 했지만 매출로 이어졌는지는 모릅니다. 소상공인에게 남는 것은 불확실한 체감 효과뿐이었습니다."
          </blockquote>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. 로컬 상권 단위 마이크로 크리에이터의 부상</h2>
          <p className="mb-6 leading-relaxed break-keep">
            유명 메가 인플루언서가 아닌, 특정 상권(성수, 홍대, 강남 등)에서 활동하며 핏이 맞는 마이크로·나노 크리에이터를 매칭하는 것이 핵심입니다. 이들은 비용은 낮추고 타겟 고객의 실제 전환율(방문)은 극대화합니다.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. 데이터로 증명하는 로컬 마케팅</h2>
          <p className="mb-6 leading-relaxed break-keep">
            이제 로컬 마케팅은 단순 노출을 넘어 콘텐츠 시청부터 실제 매장 방문 및 구매까지 데이터를 추적하고 성과를 숫자로 증명하는 방향으로 진화하고 있습니다. 텐더빌레는 이 모든 과정을 하나로 잇는 인프라를 제공합니다.
          </p>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200 flex justify-between items-center">
          <div className="flex space-x-4">
            <button className="flex items-center text-slate-500 hover:text-slate-900 text-sm font-bold uppercase tracking-wider transition-colors">
              <Share2 className="mr-2 h-5 w-5" /> 기사 공유하기
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
