import { motion, useInView, animate } from 'motion/react';
import { ArrowRight, CheckCircle2, TrendingUp, Users, Target, Search, BarChart, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

function AnimatedCounter({ value, suffix = "", duration = 2 }: { value: number, suffix?: string, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView && ref.current) {
      const isFloatTarget = value % 1 !== 0;
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate(currentValue) {
          if (ref.current) {
            const formatted = isFloatTarget
                ? currentValue.toFixed(1) 
                : Math.round(currentValue).toString();
            ref.current.textContent = formatted + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [inView, value, suffix, duration]);

  return <span ref={ref}>0{suffix}</span>;
}

function FAQAccordion({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        className="w-full flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-slate-900">{question}</span>
        <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <motion.div 
        initial={false} 
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} 
        className="overflow-hidden"
      >
        <p className="pt-4 text-slate-600 text-sm leading-relaxed break-keep">{answer}</p>
      </motion.div>
    </div>
  );
}

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-400 via-transparent to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={stagger}
            className="text-left lg:col-span-7 flex flex-col justify-center space-y-8"
          >
            <div className="space-y-4">
              <motion.span variants={fadeInUp} className="text-xs font-bold text-indigo-600 uppercase tracking-[0.3em] block">
                로컬 인플루언서 매칭 플랫폼
              </motion.span>
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight break-keep">
                발견.<br/>방문.<br/><span className="text-indigo-600">증명.</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-500 max-w-lg leading-relaxed break-keep">
                콘텐츠로 성공 가능성이 있는 매장 혹은 브랜드를 발견하고, 실제 방문 데이터로 마케팅 성과를 투명하게 증명하는 로컬 인플루언서 매칭 플랫폼 텐더빌레입니다.
              </motion.p>
            </div>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link to="/inquiry" className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-100 uppercase tracking-wider hover:bg-indigo-700 hover:-translate-y-1 hover:shadow-indigo-500/30 transition-all duration-300">
                캠페인 시작하기
              </Link>
              <Link to="/blog" className="inline-flex items-center justify-center px-8 py-4 border border-slate-300 rounded-xl font-bold text-sm uppercase tracking-wider bg-white text-slate-700 hover:bg-slate-50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                인사이트 보기
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200 mt-8">
              <div className="space-y-1">
                <p className="text-3xl font-black text-slate-900"><AnimatedCounter value={150} suffix="+" /></p>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest break-keep">핵심 상권 제휴</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-black text-slate-900"><AnimatedCounter value={4.8} suffix="M" /></p>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest break-keep">숏폼 누적 조회</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-black text-slate-900"><AnimatedCounter value={92} suffix="%" /></p>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest break-keep">재계약률</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block lg:col-span-5"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://i.postimg.cc/LXNKxHjj/Kakao-Talk-20260627-170929321.jpg" 
                alt="Tendervillele Creator" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>
            
            {/* Floating Banner */}
            <div className="absolute -bottom-6 -left-12 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-6 z-20">
              <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                IG
              </div>
              <div className="flex-1"> 
                <p className="text-sm font-bold text-slate-900">공식 인스타그램 피드</p>
                <p className="text-xs text-slate-400">@oosshh_love — 텐더빌레 전속 인플루언서</p>
              </div>
              <a href="https://www.instagram.com/oosshh_love/" target="_blank" rel="noreferrer" className="px-4 py-2 bg-slate-100 text-slate-900 rounded-lg text-xs font-bold hover:bg-slate-200 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 whitespace-nowrap">
                보기
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services/Core Values */}
      <section className="py-24 bg-white" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-[0.3em]">측정 가능한 로컬 마케팅</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight break-keep">성공 가능성이 있는 매장 혹은 브랜드를 발견하는 새로운 방식</h2>
            <p className="text-lg text-slate-500 break-keep">기존의 비싸고 불확실한 노출 중심 광고에서 벗어나, 콘텐츠와 데이터를 잇는 확실한 솔루션을 제공합니다.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Search, title: '콘텐츠로 발견', desc: '고객들은 이제 검색이 아닌 숏폼을 보고 매장을 찾습니다. 로컬 크리에이터의 매력적인 콘텐츠로 성공 가능성이 있는 매장 혹은 브랜드를 새롭게 발견하게 합니다.' },
              { icon: Users, title: '마이크로 타겟팅', desc: '비싼 전국구 유명인이 아닌, 실제 상권 기반의 마이크로·나노 크리에이터와 매칭하여 마케팅 비용은 낮추고 전환율은 높입니다.' },
              { icon: BarChart, title: '데이터로 증명', desc: '단순한 조회수나 클릭수만 보여주는 것이 아닙니다. 캠페인을 통한 실제 매장 방문 및 성과를 데이터 리포트로 투명하게 증명합니다.' }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-white shadow-sm border border-slate-200 hover:border-indigo-200 transition-colors flex flex-col"
              >
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm flex-1">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-[0.3em]">How It Works</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight break-keep">체계적인 로컬 마케팅 프로세스</h2>
            <p className="text-lg text-slate-500 break-keep">복잡한 인플루언서 섭외부터 성과 측정까지, 텐더빌레가 모든 과정을 알아서 진행합니다.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2" />
            
            {[
              { step: '01', title: '캠페인 및 상권 분석', desc: '매장의 특성과 핵심 타겟 고객층, 주변 상권을 데이터를 기반으로 정밀하게 분석합니다.' },
              { step: '02', title: '맞춤 크리에이터 매칭', desc: '단순 팔로워 수가 아닌, 해당 지역에서 실제 영향력을 가진 마이크로·나노 크리에이터를 매칭합니다.' },
              { step: '03', title: '콘텐츠 제작 및 노출', desc: '크리에이터가 매장을 직접 방문하여 매력적인 숏폼 콘텐츠를 제작하고 멀티채널에 노출합니다.' },
              { step: '04', title: '방문 전환 및 리포팅', desc: '콘텐츠를 통한 실제 매장 방문객 데이터를 수집하여, 마케팅 성과를 투명한 리포트로 제공합니다.' }
            ].map((process, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 relative flex flex-col h-full"
              >
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-black text-lg mb-6 absolute -top-6 left-8 shadow-lg shadow-indigo-200">
                  {process.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-4 mb-3">{process.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm flex-1">{process.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Creator Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden" id="partners">
        <div className="max-w-7xl mx-auto px-4 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1 lg:col-span-6 relative"
            >
              <img 
                src="https://i.postimg.cc/W1wvd6hc/Kakao-Talk-20260627-170929321-01.jpg" 
                alt="Tendervillele Partner" 
                className="rounded-3xl object-cover aspect-[4/5] shadow-lg w-full max-w-md mx-auto lg:mx-0"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-[0.3em] block mb-4">커머스 허브</span>
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-[1.3] break-keep">
                사장님과 크리에이터를<br/>
                <span className="text-slate-400">잇는 생태계.</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-lg break-keep">
                콘텐츠 제작부터 매장 매칭, 성과 측정까지 하나로 연결합니다. 소상공인은 부담 없이 마케팅을 시작하고, 크리에이터는 지역 기반으로 성장할 수 있는 로컬 커머스 인프라를 만듭니다.
              </p>
              
              <ul className="space-y-4 mb-10">
                {['상권별 마이크로 크리에이터 네트워크', '데이터 기반 매장·크리에이터 자동 매칭', '조회수 위주가 아닌 방문형 성과 리포트', '플랫폼 내 캠페인 및 콘텐츠 통합 관리'].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-300 text-sm font-semibold break-keep">
                    <CheckCircle2 className="h-5 w-5 text-indigo-500 mr-4 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/inquiry" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-indigo-50 hover:-translate-y-1 hover:shadow-lg hover:shadow-white/20 transition-all duration-300">
                함께하기
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-[0.3em]">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight break-keep">파트너들의 생생한 후기</h2>
            <p className="text-lg text-slate-500 break-keep">텐더빌레와 함께 만들어낸 의미 있는 변화의 이야기들을 만나보세요.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "텐더빌레 덕분에 우리 동네 타겟 고객들에게 매장을 확실하게 알릴 수 있었습니다. 콘텐츠가 올라간 주말에는 평소보다 방문객이 3배나 늘었어요.", author: "김민재", role: "카페 '연남동 숲' 사장" },
              { text: "기존 광고는 돈만 쓰고 효과를 체감하기 어려웠는데, 텐더빌레는 기프티콘 사용 데이터로 마케팅 성과를 숫자로 딱 보여주니 신뢰가 갑니다.", author: "박지윤", role: "레스토랑 '비스트로 성수' 대표" },
              { text: "우리 상권에 딱 맞는 크리에이터를 알아서 매칭해주는 점이 너무 편리합니다. 콘텐츠 퀄리티도 뛰어나서 매장 브랜딩에 큰 도움이 되었습니다.", author: "이도현", role: "편집샵 '공간' 마케팅 담당자" }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col relative"
              >
                <div className="text-indigo-200 mb-6">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.017 21L16.411 14.594C16.924 13.253 17.18 11.956 17.18 10.703C17.18 8.618 16.598 7.025 15.434 5.924C14.27 4.823 12.871 4.272 11.237 4.272C10.724 4.272 10.168 4.364 9.57 4.547L10.04 6.784C10.51 6.643 10.959 6.573 11.386 6.573C12.412 6.573 13.193 6.892 13.727 7.53C14.262 8.169 14.529 9.07 14.529 10.234C14.529 11.089 14.39 11.965 14.112 12.863L11.536 21H14.017ZM6.444 21L8.838 14.594C9.351 13.253 9.607 11.956 9.607 10.703C9.607 8.618 9.025 7.025 7.861 5.924C6.697 4.823 5.298 4.272 3.664 4.272C3.151 4.272 2.595 4.364 1.997 4.547L2.467 6.784C2.937 6.643 3.386 6.573 3.813 6.573C4.839 6.573 5.62 6.892 6.154 7.53C6.689 8.169 6.956 9.07 6.956 10.234C6.956 11.089 6.817 11.965 6.539 12.863L3.963 21H6.444Z" />
                  </svg>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium mb-8 flex-1 break-keep">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{testimonial.author}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 space-y-4"
          >
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-[0.3em]">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight break-keep">자주 묻는 질문</h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm"
          >
            {[
              { q: "캠페인 진행 기간은 어느 정도 소요되나요?", a: "매장 분석부터 크리에이터 매칭, 콘텐츠 기획 및 제작, 업로드까지 통상 2~3주 정도 소요됩니다. 빠른 진행이 필요한 경우 긴급 매칭 옵션을 선택하실 수 있습니다." },
              { q: "크리에이터 섭외 기준이 무엇인가요?", a: "단순히 팔로워 수가 많은 것보다, 실제 해당 상권에 방문할 가능성이 높은 타겟 고객층과 소통하는 마이크로/나노 크리에이터를 우선적으로 선별하여 매칭합니다." },
              { q: "마케팅 성과는 어떻게 확인할 수 있나요?", a: "텐더빌레 플랫폼 내 대시보드를 통해 숏폼 콘텐츠의 노출 및 반응(조회수, 좋아요, 댓글 등) 데이터는 물론, 기프티콘 구매 및 실제 매장 방문 데이터까지 리포트로 제공해 드립니다." },
              { q: "비용은 어떻게 책정되나요?", a: "캠페인의 규모, 매칭되는 크리에이터의 등급 및 수에 따라 유연하게 구성할 수 있는 월 구독형 상품과 건별 결제 상품이 준비되어 있습니다. 자세한 비용은 문의를 남겨주시면 상담을 통해 안내해 드립니다." }
            ].map((faq, idx) => (
              <FAQAccordion key={idx} question={faq.q} answer={faq.a} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-indigo-600 text-white text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 sm:px-12"
        >
          <span className="text-xs font-bold text-indigo-200 uppercase tracking-[0.3em] block mb-4">Get Started</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6 break-keep">영향력을 확장할 준비가 되셨나요?</h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto break-keep">
            전략적인 로컬 크리에이터 파트너십을 통해 산업을 재편하고 있는 선도적인 브랜드들과 함께하세요.
          </p>
          <Link to="/inquiry" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-sm shadow-xl shadow-indigo-900/20 uppercase tracking-wider hover:bg-slate-50 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
            팀에 문의하기
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
