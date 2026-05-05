import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Search, Play, Pause, ArrowLeft, Terminal, Timer, Zap, Scale, Heart, Utensils, Wheat, Egg, Leaf, Sun, Flame, Sparkles, Loader2 } from 'lucide-react';
import { RECIPIES } from './data/recipes';
import { Recipe, Mood } from './types';
import { remixRecipe, askChef, generateRecipe } from './services/geminiService';

const getIcon = (name: string) => {
  const icons: Record<string, any> = { Soup, Wheat, Egg, Leaf, Zap, Utensils, Flame, Sun, Citrus: Sun };
  const Icon = icons[name] || Sparkles;
  return <Icon size={20} />;
};

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('savora-recipes');
    return saved ? JSON.parse(saved) : RECIPIES;
  });
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [activeMood, setActiveMood] = useState<Mood | 'All'>('All');
  const [isCookingMode, setIsCookingMode] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatePrompt, setGeneratePrompt] = useState('');
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('savora-recipes', JSON.stringify(recipes));
  }, [recipes]);

  const filteredRecipes = recipes.filter(r => {
    const matchesMood = activeMood === 'All' || r.mood === activeMood;
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.ingredients.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesMood && matchesSearch;
  });

  const handleGenerateRecipe = async () => {
    if (!generatePrompt.trim()) return;
    setIsGenerating(true);
    try {
      const newRecipe = await generateRecipe(generatePrompt);
      if (newRecipe) {
        setRecipes(prev => [newRecipe, ...prev]);
        setShowGenerateModal(false);
        setGeneratePrompt('');
        setSelectedRecipe(newRecipe);
      }
    } catch (e) {
      console.error(e);
      alert("Failed to generate recipe. Check console for details.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-accent/30">
      <AnimatePresence mode="wait">
        {!isCookingMode ? (
          <motion.div
            key="gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pb-20"
          >
            {/* Header Navigation */}
            <nav className="sticky top-0 z-50 bg-natural-bg/80 backdrop-blur-md border-b border-natural-border px-10 py-6 flex items-center justify-between">
              <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveMood('All')}>
                <motion.div 
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  className="w-10 h-10 bg-natural-primary rounded-full flex items-center justify-center text-natural-bg font-bold text-xl shadow-lg shadow-natural-primary/20"
                >
                  S
                </motion.div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-natural-primary">Savora</h1>
              </div>
              <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-natural-secondary">
                <a href="#" className="text-natural-primary border-b-2 border-natural-primary pb-1">Discover</a>
                <a href="#" className="hover:text-natural-primary transition-colors">Courses</a>
                <a href="#" className="hover:text-natural-primary transition-colors">Community</a>
              </div>
              <div className="flex gap-4 items-center">
                <div className="relative group flex items-center">
                  <Search size={14} className="absolute left-4 text-natural-secondary" />
                  <input 
                    type="text" 
                    placeholder="Search ingredients..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 rounded-full border border-natural-border bg-transparent text-xs font-bold tracking-tighter focus:outline-none focus:border-natural-accent transition-colors w-48 md:w-64 placeholder:text-natural-secondary/50 placeholder:uppercase"
                  />
                </div>
                <div className="w-10 h-10 rounded-full bg-natural-border border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform" />
              </div>
            </nav>

            {/* Hero Section */}
            <section className="px-10 py-8 md:py-12 max-w-7xl mx-auto">
              <div className="relative rounded-[48px] overflow-hidden bg-natural-border min-h-[450px] md:min-h-[550px] flex items-center px-10 md:px-20 group">
                <img 
                   src="https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=2000&auto=format&fit=crop" 
                   className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-[3000ms] ease-out" 
                   alt="Modern Kitchen" 
                   referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent" />
                
                <div className="relative z-10 max-w-2xl">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="text-white/90 text-xs font-bold uppercase tracking-[0.2em] mb-4 block">Featured Kitchen Journal</span>
                    <h2 className="text-white font-display text-5xl md:text-8xl leading-[0.95] mb-8">
                      The art of <br/> slow <span className="italic">savors.</span>
                    </h2>
                    <p className="text-white/80 text-lg md:text-xl max-w-md mb-10 leading-relaxed font-serif italic">
                      Bringing nature to the table with earth-conscious techniques and immersive interactive guidance.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button 
                        onClick={() => setSelectedRecipe(recipes[0])}
                        className="bg-natural-primary text-white px-10 py-5 rounded-full font-bold hover:bg-natural-accent transform hover:-translate-y-1 transition-all flex items-center gap-3 shadow-xl uppercase text-xs tracking-widest"
                      >
                        Start Cooking <Play size={16} fill="currentColor" />
                      </button>
                      <button 
                        onClick={() => setShowGenerateModal(true)}
                        className="bg-white text-natural-primary border border-natural-border px-10 py-5 rounded-full font-bold hover:bg-natural-bg transform hover:-translate-y-1 transition-all flex items-center gap-3 shadow-xl uppercase text-xs tracking-widest"
                      >
                        Create Recipe <Sparkles size={16} />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Mood Selection */}
            <section className="px-10 py-4 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-natural-border pb-8">
                <div>
                  <p className="text-natural-secondary font-bold tracking-[0.2em] text-[10px] uppercase mb-2">Curated Experience</p>
                  <h3 className="text-4xl font-display font-bold text-natural-primary italic">Recipe Journal</h3>
                </div>
                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-2">
                  {['All', 'Zen Flow', 'Quick Fix', 'Power Lunch', 'Cheat Day', 'Adventurous'].map((mood) => (
                    <button
                      key={mood}
                      onClick={() => setActiveMood(mood as any)}
                      className={`text-sm font-bold uppercase tracking-widest transition-all pb-1 border-b-2 focus:outline-none ${
                        activeMood === mood 
                          ? 'text-natural-primary border-natural-primary' 
                          : 'text-natural-secondary border-transparent hover:text-natural-primary'
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipe Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-left">
                {filteredRecipes.map((recipe, i) => (
                  <motion.div
                    key={recipe.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    layoutId={`recipe-${recipe.id}`}
                    onClick={() => setSelectedRecipe(recipe)}
                    className="group cursor-pointer"
                  >
                    <div className="h-[400px] relative rounded-[40px] overflow-hidden mb-6 bg-natural-border shadow-sm border border-natural-border-light">
                      <img 
                        src={recipe.image} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                        alt={recipe.title}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                      <div className="absolute bottom-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                        {recipe.prepTime} MIN
                      </div>
                    </div>
                    <div className="px-2">
                      <span className="text-natural-accent font-bold text-[10px] uppercase tracking-[0.2em] mb-2 block">{recipe.mood}</span>
                      <h3 className="text-3xl font-display font-bold text-natural-primary mb-3 leading-tight group-hover:text-natural-accent transition-all duration-300 transform group-hover:translate-x-1">{recipe.title}</h3>
                      <p className="text-natural-secondary text-sm font-serif leading-relaxed italic line-clamp-2">
                        {recipe.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </motion.div>
        ) : selectedRecipe && (
          <CookingView 
            recipe={selectedRecipe} 
            onExit={() => setIsCookingMode(false)} 
          />
        )}
      </AnimatePresence>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedRecipe && !isCookingMode && (
          <motion.div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="fixed inset-0 bg-natural-primary/60 backdrop-blur-md" onClick={() => setSelectedRecipe(null)} />
            <motion.div 
              layoutId={`recipe-${selectedRecipe.id}`}
              className="bg-natural-bg w-full max-w-6xl min-h-[85vh] rounded-[48px] overflow-hidden flex flex-col md:flex-row relative z-10 shadow-2xl my-auto border border-natural-border"
            >
              <button 
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-8 left-8 z-20 w-12 h-12 bg-white/80 backdrop-blur-sm border border-natural-border text-natural-primary rounded-full flex items-center justify-center hover:bg-natural-primary hover:text-white transition-all shadow-sm focus:outline-none"
              >
                <ArrowLeft size={20} />
              </button>
              
              <div className="w-full md:w-5/12 h-[350px] md:h-auto shrink-0 relative bg-natural-border">
                <img src={selectedRecipe.image} className="w-full h-full object-cover mix-blend-multiply opacity-80" alt={selectedRecipe.title} referrerPolicy="no-referrer" />
                <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-natural-primary/20 via-transparent to-transparent">
                   <div className="flex gap-4">
                      <div className="flex-1 bg-white rounded-3xl p-6 shadow-sm border border-natural-border-light">
                        <p className="text-[10px] font-bold text-natural-secondary uppercase tracking-widest mb-1">Time</p>
                        <p className="text-2xl font-display font-bold text-natural-primary">{selectedRecipe.prepTime}m</p>
                      </div>
                      <div className="flex-1 bg-white rounded-3xl p-6 shadow-sm border border-natural-border-light">
                        <p className="text-[10px] font-bold text-natural-secondary uppercase tracking-widest mb-1">Cals</p>
                        <p className="text-2xl font-display font-bold text-natural-primary">{selectedRecipe.calories}</p>
                      </div>
                   </div>
                </div>
              </div>

              <div className="p-10 md:p-16 overflow-y-auto flex-1">
                <div className="max-w-xl mx-auto md:mx-0">
                  <span className="text-natural-accent font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Kitchen Journal // {selectedRecipe.id}</span>
                  <h2 className="text-5xl md:text-6xl font-display font-bold text-natural-primary mb-8 leading-tight">{selectedRecipe.title}</h2>
                  
                  <div className="space-y-12">
                     {/* Flavor Profile infographic */}
                    <div className="bg-natural-primary text-white rounded-[32px] p-8 shadow-lg">
                      <h3 className="text-[10px] uppercase tracking-[0.2em] mb-6 opacity-80 font-bold">Atmospheric Profile</h3>
                      <div className="space-y-6">
                        {[
                          { label: 'Earthy', value: selectedRecipe.mood === 'Zen Flow' ? 90 : 40, color: 'bg-natural-accent' },
                          { label: 'Savory', value: 75, color: 'bg-natural-accent' },
                          { label: 'Brightness', value: selectedRecipe.mood === 'Quick Fix' ? 85 : 30, color: 'bg-natural-accent' },
                        ].map((stat, i) => (
                          <div key={i}>
                            <div className="flex justify-between text-[10px] uppercase font-bold mb-2"><span>{stat.label}</span><span>{stat.value}%</span></div>
                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${stat.value}%` }}
                                transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                className={`h-full ${stat.color}`} 
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-natural-border-light">
                      <h4 className="font-display italic text-2xl mb-6 text-natural-primary border-b border-natural-border-light pb-4 flex items-center justify-between">
                        The Harvest 
                        <span className="text-[10px] font-sans not-italic text-natural-secondary uppercase tracking-[0.25em] font-bold">{selectedRecipe.ingredients.length} units</span>
                      </h4>
                      <div className="space-y-4">
                        {selectedRecipe.ingredients.map((ing, i) => (
                          <div key={i} className="flex justify-between items-center pb-3 border-b border-natural-border-light last:border-0 group cursor-default">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 rounded-full bg-natural-bg border border-natural-border flex items-center justify-center text-natural-secondary group-hover:bg-natural-primary group-hover:text-white transition-all duration-300">
                                  {getIcon(ing.icon)}
                               </div>
                               <span className="text-sm font-semibold tracking-tight">{ing.name}</span>
                            </div>
                            <span className="text-natural-secondary italic text-sm font-serif">{ing.amount} {ing.unit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4">
                      <button 
                        onClick={() => setIsCookingMode(true)}
                        className="w-full bg-natural-primary text-white py-8 rounded-[32px] font-bold text-lg hover:bg-natural-accent transition-all duration-300 flex items-center justify-center gap-4 active:scale-[0.98] shadow-xl uppercase tracking-[0.2em] focus:outline-none"
                      >
                        Enter Session <Play size={20} fill="currentColor" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Generate Recipe Modal */}
      <AnimatePresence>
        {showGenerateModal && (
          <motion.div 
            className="fixed inset-0 z-[150] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => !isGenerating && setShowGenerateModal(false)} />
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-natural-bg w-full max-w-lg rounded-[40px] p-8 md:p-12 relative z-10 shadow-2xl border border-natural-border"
            >
              <button 
                onClick={() => !isGenerating && setShowGenerateModal(false)}
                className="absolute top-6 right-6 p-2 bg-white/50 rounded-full hover:bg-white transition-colors"
                disabled={isGenerating}
              >
                ✕
              </button>
              
              <div className="mb-8 text-center">
                <div className="w-16 h-16 bg-natural-primary rounded-full mx-auto flex items-center justify-center text-white mb-4 shadow-lg">
                   <Sparkles size={24} />
                </div>
                <h3 className="text-3xl font-display font-bold text-natural-primary mb-2">Create Recipe</h3>
                <p className="text-natural-secondary text-sm italic font-serif">What's in your fridge? Or what are you craving?</p>
              </div>

              <div className="space-y-6">
                 <textarea 
                   value={generatePrompt}
                   onChange={e => setGeneratePrompt(e.target.value)}
                   disabled={isGenerating}
                   placeholder="e.g., I have chicken, rice, and broccoli. Make it spicy!"
                   className="w-full bg-white border border-natural-border rounded-[24px] p-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-natural-accent/50 resize-none h-32"
                 />
                 
                 <button 
                   onClick={handleGenerateRecipe}
                   disabled={isGenerating || !generatePrompt.trim()}
                   className="w-full bg-natural-primary text-white py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-natural-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
                 >
                   {isGenerating ? (
                     <>Generating Magic <Loader2 size={16} className="animate-spin" /></>
                   ) : (
                     <>Generate Recipe</>
                   )}
                 </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CookingView({ recipe, onExit }: { recipe: Recipe, onExit: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'chef' | 'user', text: string }[]>([
    { role: 'chef', text: `Session initialized. I'm monitoring the ${recipe.title} flow. How can I assist?` }
  ]);
  const [isAsking, setIsAsking] = useState(false);
  const [remixResult, setRemixResult] = useState<{title: string, modifications: string, newIngredients: string[], chefTip: string} | null>(null);
  const [isRemixing, setIsRemixing] = useState(false);
  const [customRemix, setCustomRemix] = useState('');
  const [stirProgress, setStirProgress] = useState(45);
  const [heatLevel, setHeatLevel] = useState(3);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    const step = recipe.steps[currentStep];
    if (step.duration) {
      setTimeLeft(step.duration * 60);
      setIsTimerRunning(false);
    } else {
      setTimeLeft(null);
      setIsTimerRunning(false);
    }
  }, [currentStep, recipe]);

  useEffect(() => {
    let timer: any;
    if (isTimerRunning && timeLeft !== null && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev !== null ? prev - 1 : null);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      // Timer finished! You could play a sound here if we had an audio file.
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft]);

  const step = recipe.steps[currentStep];
  const isLastStep = currentStep === recipe.steps.length - 1;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Determine infographic type based on instruction text
  const stepLower = step.instruction.toLowerCase();
  const isHeated = stepLower.includes('boil') || stepLower.includes('simmer') || stepLower.includes('sauté') || stepLower.includes('cook') || stepLower.includes('fry');
  const isMechanical = stepLower.includes('stir') || stepLower.includes('whisk') || stepLower.includes('mash') || stepLower.includes('mince') || stepLower.includes('chop');
  const isTiming = !!step.duration;

  const handleAsk = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAsking(true);
    
    const response = await askChef(userMsg, recipe.title);
    setChatHistory(prev => [...prev, { role: 'chef', text: response || 'Communication link fragmented. Please retry.' }]);
    setIsAsking(false);

    setTimeout(() => {
      const container = document.getElementById('chat-scroll');
      if (container) container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  const handleRemix = async (type: string) => {
    setIsRemixing(true);
    const result = await remixRecipe(recipe.title, type);
    setRemixResult(result);
    setIsRemixing(false);
  };

  const progress = ((currentStep + 1) / recipe.steps.length) * 100;

  return (
    <motion.div 
      key="cooking-mode"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-natural-bg flex flex-col lg:flex-row overflow-hidden"
    >
      {/* Sidebar - Visuals & Chat */}
      <div className="w-full lg:w-[450px] border-r border-natural-border bg-white flex flex-col h-full shrink-0 shadow-xl z-20">
        <div className="p-8 border-b border-natural-border flex items-center justify-between">
           <button onClick={onExit} className="flex items-center gap-2 font-bold text-xs tracking-widest text-natural-secondary hover:text-natural-primary transition-colors group uppercase focus:outline-none">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Exit Session
           </button>
           <div className="px-4 py-1.5 bg-natural-accent/10 text-natural-accent text-[9px] font-bold uppercase rounded-full tracking-[0.2em] animate-pulse">
              Observing Flow
           </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-8" id="chat-scroll">
          <div className="mb-12 text-center">
            <div 
              className="w-20 h-20 bg-natural-primary rounded-full shadow-lg mx-auto flex items-center justify-center text-white mb-6 font-display text-2xl"
            >
               S
            </div>
            <h3 className="text-2xl font-display font-bold text-natural-primary mb-2">Kitchen Journal</h3>
            <p className="text-natural-secondary font-bold text-[10px] uppercase tracking-widest leading-relaxed px-10">Real-time troubleshooting & variant generation</p>
          </div>

          <div className="space-y-6 mb-12">
            {chatHistory.map((chat, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key={i} 
                className={`flex ${chat.role === 'chef' ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[85%] p-6 rounded-[32px] font-medium leading-relaxed text-sm shadow-sm transition-all hover:shadow-md ${
                  chat.role === 'chef' 
                    ? 'bg-natural-bg text-natural-text rounded-bl-none border border-natural-border' 
                    : 'bg-natural-primary text-white rounded-br-none shadow-natural-primary/20'
                }`}>
                  {chat.text}
                </div>
              </motion.div>
            ))}
            {isAsking && (
               <div className="flex justify-start">
                  <div className="bg-natural-bg p-6 rounded-[32px] border border-natural-border flex gap-1.5">
                     <div className="w-1.5 h-1.5 bg-natural-accent rounded-full animate-bounce" />
                     <div className="w-1.5 h-1.5 bg-natural-accent rounded-full animate-bounce [animation-delay:0.2s]" />
                     <div className="w-1.5 h-1.5 bg-natural-accent rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
               </div>
            )}
          </div>

          <div className="sticky bottom-0 bg-white pt-4">
            <div className="relative mb-12">
                <input 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                  placeholder="Query the observer..."
                  className="w-full bg-natural-bg border border-natural-border p-6 pr-16 rounded-[28px] text-sm font-bold focus:outline-none focus:ring-4 focus:ring-natural-accent/10 transition-all placeholder:text-natural-secondary/40"
                />
                <button 
                  onClick={handleAsk}
                  className="absolute right-3 top-3 w-12 h-12 bg-natural-primary text-white rounded-2xl flex items-center justify-center hover:bg-natural-accent transition-all hover:scale-105 active:scale-95 shadow-lg group focus:outline-none"
                >
                  <Terminal size={18} className="group-hover:rotate-12 transition-transform" />
                </button>
            </div>

            <div className="pb-4">
              <h4 className="text-[10px] font-bold text-natural-secondary uppercase tracking-[0.3em] mb-4 text-center">Experimental Variants</h4>
              <div className="grid grid-cols-2 gap-3 pb-3">
                 {['Vegan Harvest', 'Botanical Heat', 'Minimalist', 'Coastal Pick'].map(t => (
                   <button 
                      key={t}
                      disabled={isRemixing}
                      onClick={() => handleRemix(t)}
                      className="p-4 bg-white border border-natural-border rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:border-natural-accent hover:text-natural-accent transition-all disabled:opacity-30 flex items-center justify-center gap-2 shadow-sm focus:outline-none"
                    >
                     {t}
                   </button>
                 ))}
              </div>
              
              <div className="flex gap-2 pb-8">
                 <input 
                    value={customRemix}
                    onChange={e => setCustomRemix(e.target.value)}
                    disabled={isRemixing}
                    placeholder="Or type a custom remix idea..."
                    className="flex-1 bg-white border border-natural-border rounded-2xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-natural-accent transition-colors placeholder:text-natural-secondary/40"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && customRemix.trim()) {
                        handleRemix(customRemix);
                        setCustomRemix('');
                      }
                    }}
                 />
                 <button 
                    disabled={isRemixing || !customRemix.trim()}
                    onClick={() => { handleRemix(customRemix); setCustomRemix(''); }}
                    className="bg-natural-primary text-white px-5 rounded-2xl hover:bg-natural-accent disabled:opacity-50 transition-colors focus:outline-none"
                 >
                   <Sparkles size={16} />
                 </button>
              </div>
              
              <AnimatePresence>
                {remixResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-8 bg-natural-primary text-white rounded-[40px] relative shadow-xl overflow-hidden border border-white/10"
                  >
                    <button onClick={() => setRemixResult(null)} className="absolute top-4 right-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors focus:outline-none">✕</button>
                    <div className="relative z-10 text-left">
                        <span className="text-natural-accent font-bold text-[10px] uppercase tracking-widest mb-2 block tracking-[0.2em]">New Logic Branch</span>
                        <h5 className="font-display text-2xl font-bold mb-1 italic">{remixResult.title}</h5>
                        <p className="text-xs text-white/60 mb-6 italic leading-relaxed">"{remixResult.modifications}"</p>
                        
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                {remixResult.newIngredients.map(ing => (
                                <span key={ing} className="px-3 py-1.5 bg-white/10 rounded-full text-[10px] font-bold border border-white/5 tracking-tight">+{ing}</span>
                                ))}
                            </div>
                            <div className="bg-white/5 p-5 rounded-2xl border border-white/10 text-xs leading-relaxed italic border-l-4 border-l-natural-accent">
                                <span className="font-bold text-natural-accent block mb-2 tracking-widest uppercase not-italic text-[10px]">Observer Tip</span>
                                {remixResult.chefTip}
                            </div>
                        </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Interactive Steps Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col items-center py-12 md:py-24 px-6 md:px-12 z-10">
        <div className="max-w-3xl w-full">
           {/* Visual Progress Map */}
           <div className="fixed top-0 left-0 lg:left-[450px] right-0 h-2 bg-natural-border z-50">
             <motion.div 
               className="h-full bg-natural-accent shadow-sm" 
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               transition={{ type: 'spring', damping: 20 }}
             />
           </div>

           <div className="mb-16 text-center">
             <div className="inline-flex items-center gap-4 mb-4">
                <div className="w-12 h-[1px] bg-natural-border" />
                <span className="text-natural-secondary font-bold text-[10px] tracking-[0.5em] uppercase">PHASE {currentStep + 1} // {recipe.steps.length}</span>
                <div className="w-12 h-[1px] bg-natural-border" />
             </div>
             <h2 className="text-4xl md:text-6xl font-display font-bold text-natural-primary tracking-tight leading-tight">{step.title}</h2>
             
             <div className="flex flex-wrap justify-center gap-4 mt-10">
                <div className="px-8 py-3 bg-white border border-natural-border rounded-full flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-natural-secondary shadow-sm">
                   <Timer size={14} className="text-natural-accent" /> 
                   {timeLeft !== null ? (
                      <div className="flex items-center gap-2 w-20">
                        <span className={`w-12 text-center font-display ${timeLeft === 0 ? 'text-red-500 animate-pulse' : ''}`}>{formatTime(timeLeft)}</span>
                        <button 
                          onClick={() => setIsTimerRunning(!isTimerRunning)} 
                          className="text-natural-primary hover:text-natural-accent transition-colors focus:outline-none"
                        >
                          {isTimerRunning ? <Pause size={14}/> : <Play size={14}/>}
                        </button>
                      </div>
                   ) : (
                     <span>{step.duration || '∞'} MINS</span>
                   )}
                </div>
                {step.isCritical && (
                    <div className="px-8 py-3 bg-natural-accent/10 border border-natural-accent/20 text-natural-accent rounded-full flex items-center gap-3 text-xs font-bold uppercase tracking-widest shadow-sm animate-pulse">
                        <Zap size={14} fill="currentColor" /> Precision Focus
                    </div>
                )}
             </div>
           </div>

           <motion.div
             key={currentStep}
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             className="bg-white p-12 md:p-20 rounded-[60px] border border-natural-border shadow-sm mb-16 relative"
           >
             <div className="absolute -top-6 left-12 h-12 bg-natural-primary text-white rounded-2xl flex items-center px-8 text-2xl font-bold font-display shadow-lg italic z-10">
               {currentStep + 1}
             </div>
             
             <div className="bg-natural-bg p-10 rounded-[32px] border-l-4 border-natural-accent mb-12 shadow-sm">
               <p className="text-2xl md:text-4xl font-serif italic text-natural-text leading-[1.4]">
                 "{step.instruction}"
               </p>
             </div>
             
             {/* Dynamic Infographics Section */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
                {/* Infographic 1: Context-Aware Meter */}
                <div className="flex flex-col items-center">
                  <div className="text-[10px] uppercase font-bold text-natural-secondary mb-6 tracking-widest">
                    {isMechanical ? 'Mechanical Momentum' : isTiming ? 'Temporal Flow' : 'Visual Reference'}
                  </div>
                  <div className="relative w-40 h-40 rounded-full border-4 border-natural-border flex items-center justify-center group cursor-pointer overflow-hidden bg-natural-bg/50" onClick={() => setStirProgress(p => (p + 15) % 100)}>
                    {isMechanical ? (
                      <motion.div 
                        className="absolute inset-[10%] rounded-full border-[10px] border-natural-accent border-t-transparent shadow-inner"
                        animate={{ rotate: 360 }}
                        transition={{ duration: stirProgress > 0 ? 40 / Math.max(1, stirProgress) : 2, repeat: Infinity, ease: 'linear' }}
                      />
                    ) : (
                      <motion.div 
                         className="absolute inset-0 bg-natural-accent/5"
                         animate={{ scale: [1, 1.1, 1] }}
                         transition={{ duration: 4, repeat: Infinity }}
                      />
                    )}
                    <div className="text-center relative z-10 transition-transform group-active:scale-90">
                      <div className="text-[9px] uppercase text-natural-secondary font-black tracking-tighter">
                        {isMechanical ? 'Activity' : isTiming ? 'Elapsed' : 'Stability'}
                      </div>
                      <div className="text-3xl font-black font-display text-natural-primary">{isMechanical ? stirProgress : progress.toFixed(0)}%</div>
                    </div>
                  </div>
                </div>

                {/* Infographic 2: Thermal or Technique Grid */}
                <div className="flex flex-col">
                  <div className="text-[10px] uppercase font-bold text-natural-secondary mb-6 tracking-widest">
                    {isHeated ? 'Thermal Saturation' : 'Technique Velocity'}
                  </div>
                   <div className="flex gap-2 h-16 items-end group">
                      {[1,2,3,4,5,6,7,8].map(i => (
                        <motion.div 
                          key={i} 
                          onClick={() => setHeatLevel(i)}
                          initial={{ height: 0 }}
                          animate={{ height: `${20 + (i <= heatLevel ? i * 10 : 0)}%` }}
                          className={`flex-1 rounded-full cursor-pointer transition-all duration-500 ${
                            i <= heatLevel 
                            ? 'bg-natural-accent shadow-sm' 
                            : 'bg-natural-border opacity-30 hover:opacity-100 hover:bg-natural-secondary'
                          }`}
                        />
                      ))}
                   </div>
                   <div className="flex justify-between mt-6 text-[10px] font-bold text-natural-secondary tracking-widest uppercase border-t border-natural-border pt-4">
                      <div className="flex flex-col">
                        <span className="opacity-40">MIN</span>
                        <span className="text-natural-primary">{isHeated ? 'REDUCED' : 'STEADY'}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <motion.div 
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="w-1.5 h-1.5 bg-natural-accent rounded-full mb-1" 
                        />
                        <span className="text-natural-accent italic lowercase font-serif italic text-xs">optimal</span>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="opacity-40 text-right">MAX</span>
                        <span className="text-natural-primary">{isHeated ? 'SEARING' : 'RAPID'}</span>
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Step Blueprint Footer */}
             <div className="relative pt-12 mt-12 border-t border-natural-border-light">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                       <span className="text-[10px] font-black text-natural-secondary/40 uppercase tracking-widest flex items-center gap-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-natural-primary" /> Active Logic: {isHeated ? 'Thermal' : 'Structural'}
                       </span>
                    </div>
                </div>
                
                <div className="flex justify-between relative px-2 mt-12">
                   <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-natural-border -translate-y-1/2" />
                   {recipe.steps.map((_, i) => (
                     <div key={i} className="relative z-10 flex flex-col items-center">
                        <motion.button 
                          onClick={() => setCurrentStep(i)}
                          initial={false}
                          animate={{ 
                            scale: i === currentStep ? 1.6 : 1,
                            backgroundColor: i < currentStep ? '#5A5A40' : (i === currentStep ? '#D4A373' : '#FFFFFF'),
                            borderColor: i <= currentStep ? (i === currentStep ? '#D4A373' : '#5A5A40') : '#E6E6D8'
                          }}
                          whileHover={{ scale: 1.4 }}
                          className={`w-3 h-3 rounded-full border-2 transition-all duration-300 shadow-sm focus:outline-none`} 
                        />
                     </div>
                   ))}
                </div>
             </div>
           </motion.div>

           <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pb-32">
             <button 
               onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
               disabled={currentStep === 0}
               className="w-full sm:w-auto px-12 py-5 rounded-full border border-natural-border text-natural-secondary font-bold hover:bg-natural-bg hover:text-natural-primary transition-all text-xs uppercase tracking-widest disabled:opacity-20 active:scale-95 shadow-sm focus:outline-none"
             >
               Recall Phase
             </button>
             {!isLastStep ? (
               <button 
                 onClick={() => setCurrentStep(currentStep + 1)}
                 className="w-full sm:w-auto px-16 py-6 rounded-full bg-natural-primary text-white font-bold hover:bg-natural-accent transition-all text-sm uppercase tracking-[0.3em] shadow-lg active:scale-[0.95] focus:outline-none transform hover:-translate-y-1"
               >
                 Advance Flow
               </button>
             ) : (
               <button 
                 onClick={onExit}
                 className="w-full sm:w-auto px-16 py-6 rounded-full bg-natural-accent text-white font-bold hover:bg-natural-primary transition-all text-sm uppercase tracking-[0.3em] shadow-lg active:scale-[0.95] focus:outline-none flex items-center gap-3"
               >
                 Complete Recipe ✨
               </button>
             )}
           </div>

           {/* Fun Bonus: Mood Music Widget */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1 }}
             className="max-w-sm mx-auto bg-white rounded-[32px] p-6 shadow-xl border border-natural-border-light flex items-center gap-6"
           >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 bg-natural-primary rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 overflow-hidden relative"
              >
                <div className="w-3 h-3 bg-natural-bg rounded-full shadow-inner relative z-10" />
                <motion.div 
                   className="absolute inset-0 bg-white/5"
                   animate={{ opacity: [0.1, 0.3, 0.1] }}
                   transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.div>
              <div className="flex-1 overflow-hidden text-left">
                <div className="text-[10px] uppercase font-bold text-natural-secondary tracking-[0.3em] mb-1">Atmospheric Sync</div>
                <div className="text-sm font-display font-bold italic text-natural-primary truncate overflow-hidden">
                  {recipe.mood === 'Zen Flow' ? 'Lofi Botanical Beats' : 'Upbeat Garden Rhythms'}
                </div>
              </div>
           </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// Simple Icon fallback logic
const Soup = (props: any) => <Zap {...props} />
