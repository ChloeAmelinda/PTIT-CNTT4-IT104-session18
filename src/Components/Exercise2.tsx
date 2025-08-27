import React, { useMemo } from 'react'

type User = {
  id: number;
  name: string;
  age: number;
};

export default function Exercise2() {
  const user: User[] = [
    { id: 1, name: 'loc', age: 18 },
    { id: 2, name: 'phuc', age: 19 },
    { id: 3, name: 'hiep', age: 19 }
  ];

  const filterUser = useMemo(() => {
    return user.filter(user => user.age > 18);
  }, [user]);

  return (
    <div>
      <h2>Bài 2:</h2>
      <h3>User more 18+:</h3>
      <ul>
        {filterUser.map(u => (
          <li key={u.id}>
            {u.name} ({u.age} tuổi)
          </li>
        ))}
      </ul>
    </div>
  );
}
