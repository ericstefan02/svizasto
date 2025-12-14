import {useState, useMemo, useCallback, useRef} from 'react';

const PAGINATION_THROTTLE_DELAY = 500;

const usePagination = ({limit}: {limit: number}) => {
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const lastCallTime = useRef(0);

  const isEndReached = useMemo(() => {
    return page * limit >= total;
  }, [page, limit, total]);

  const increasePageIfPossible = useCallback(() => {
    const now = Date.now();

    // Prevent rapid successive calls within 500ms
    if (now - lastCallTime.current < PAGINATION_THROTTLE_DELAY) {
      return;
    }

    if (!isEndReached && !loading) {
      lastCallTime.current = now;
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
