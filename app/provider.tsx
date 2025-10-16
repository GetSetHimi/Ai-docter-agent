"use client";
import React, { useEffect, useState } from 'react'
import axios from 'axios';

import { UserDetailContext } from '@/context/UserDetail';

export type UseDetail = {
  name : string,
  email : string,
  credit : number,
}

function Provider({ children }: { children: React.ReactNode }) {
  const [userDetail, setUserDetail] = useState<UseDetail | undefined>(undefined);

  useEffect(() => {
    initializeUser();
  }, []);

  const initializeUser = async () => {
    try {
      const dummyUser = {
        name: 'Guest User',
        email: 'guest@example.com',
        credit: 100
      };
      setUserDetail(dummyUser);
    } catch (error) {
      console.error("Error initializing user:", error);
    }
  }

  return (
    <div> 
      <UserDetailContext.Provider value={userDetail}>
        {children}
      </UserDetailContext.Provider>
    </div>
  )
}

export default Provider
