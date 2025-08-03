import { NextRequest, NextResponse } from 'next/server';
import { problems } from '@/lib/data';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  const searchTerm = query.toLowerCase();
  
  // Search through problems
  const results = problems
    .filter(problem => 
      problem.keyword.toLowerCase().includes(searchTerm) ||
      problem.title.toLowerCase().includes(searchTerm) ||
      problem.description.toLowerCase().includes(searchTerm)
    )
    .map(problem => ({
      keyword: problem.keyword,
      title: problem.title,
      description: problem.description,
      url: `/how-to-get-rid-of-${problem.keyword}.html`,
      monthlySearches: problem.monthlySearches,
      category: problem.category
    }))
    .slice(0, 10); // Limit to 10 results

  return NextResponse.json({ results });
} 