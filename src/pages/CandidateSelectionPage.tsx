import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInterviewStore } from '@/store/interviewStore';
import { candidates } from '@/lib/data';
import { CandidateCard } from '@/components/CandidateCard';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { CardSkeleton } from '@/components/ui/SkeletonLoader';
import { Search, Filter, Users, SlidersHorizontal } from 'lucide-react';

export function CandidateSelectionPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isLoading] = useState(false);
  const { selectCandidate } = useInterviewStore();
  const navigate = useNavigate();

  const filters = [
    { id: 'all', label: 'All Candidates' },
    { id: 'ai', label: 'AI Engineering' },
    { id: 'ml', label: 'ML Engineering' },
    { id: 'dl', label: 'Deep Learning' },
  ];

  const filteredCandidates = candidates.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFilter =
      selectedFilter === 'all' ||
      (selectedFilter === 'ai' && c.role.includes('AI')) ||
      (selectedFilter === 'ml' && c.role.includes('ML')) ||
      (selectedFilter === 'dl' && c.role.includes('Deep Learning'));

    return matchesSearch && matchesFilter;
  });

  const handleSelectCandidate = (candidate: typeof candidates[0]) => {
    selectCandidate(candidate);
    navigate('/interview');
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-text-primary">Select Candidate</h1>
              <p className="text-text-secondary">Choose a student to begin the technical interview</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <GlassCard className="p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search by name, role, or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-glass-panel border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto">
              <SlidersHorizontal className="w-4 h-4 text-text-secondary flex-shrink-0" />
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedFilter === filter.id
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'bg-white/5 text-text-secondary border border-transparent hover:bg-white/10'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Candidates', value: candidates.length },
            { label: 'Available Now', value: candidates.filter((c) => c.progress > 50).length },
            { label: 'Avg Progress', value: `${Math.round(candidates.reduce((a, c) => a + c.progress, 0) / candidates.length)}%` },
            { label: 'Curriculum Days', value: '24' },
          ].map((stat) => (
            <GlassCard key={stat.label} className="p-4 text-center">
              <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
              <div className="text-xs text-text-secondary mt-1">{stat.label}</div>
            </GlassCard>
          ))}
        </div>

        {/* Candidate Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCandidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                onSelect={() => handleSelectCandidate(candidate)}
              />
            ))}
          </div>
        )}

        {filteredCandidates.length === 0 && (
          <GlassCard className="p-12 text-center">
            <Filter className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">No candidates found</h3>
            <p className="text-sm text-text-secondary">Try adjusting your search or filter criteria</p>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
