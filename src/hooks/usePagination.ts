import {useState, useMemo, useCallback} from 'react';

const usePagination = ({limit}: {limit: number}) => {
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const isEndReached = useMemo(() => {
    return page * limit >= total;
  }, [page, limit, total]);

  const increasePageIfPossible = useCallback(() => {
    if (!isEndReached && !loading) {
      setPage(prevPage => prevPage + 1);
    }
  }, [isEndReached, loading]);

  return {
    page,
    setPage,
    total,
    setTotal,
    loading,
    setLoading,
    isEndReached,
    increasePageIfPossible,
  };
};

export default usePagination;
