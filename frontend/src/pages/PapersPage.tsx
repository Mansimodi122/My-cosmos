import { useSearchParams } from "react-router-dom";
import { PaperCard } from "../components/PaperCard";
import { AsyncView } from "../components/AsyncView";
import { EmptyState, SectionHeader } from "../components/ui";
import { useAsync } from "../hooks/useAsync";
import { api } from "../api";

export function PapersPage() {
  const [searchParams] = useSearchParams();

  const topic = searchParams.get("topic") ?? "";
  const country = searchParams.get("country") ?? "";
  const q = searchParams.get("q") ?? "";

  const papers = useAsync(
    () =>
      api.queryPapers({
        q: q || undefined,
        topic: topic || undefined,
        country: country || undefined,
        page: 1,
        page_size: 20,
        sort: "newest",
      }),
    [q, topic, country],
  );

  return (
    <main className="container-cosmos space-y-8 py-10">
      <SectionHeader
        eyebrow="Research Library"
        title="Explore Papers"
        description="Discover research papers, topics, methods and scientific publications."
      />

      <AsyncView state={papers} loading="Loading research papers…">
        {(result) =>
          result.items.length === 0 ? (
            <EmptyState title="No research papers found." />
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-navy-500">
                Showing {result.items.length} of {result.total} papers
              </p>

              {result.items.map((paper) => (
                <PaperCard key={paper.paper_id} paper={paper} />
              ))}
            </div>
          )
        }
      </AsyncView>
    </main>
  );
}

