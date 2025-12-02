import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { collection, addDoc, getDocs, serverTimestamp } from 'firebase/firestore';

import { Grid, Stack, Typography } from '@mui/material';

import TripForm from './trip-form';
import { db, auth } from '../../../firebaseConfig';

export function AddDailyTrip() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);

  const [formData, setFormData] = useState<any>({
    customerId: '',
    driverId: '',
    fromLocation: '',
    toLocation: '',
    consignorGST: '',
    consigneeGST: '',
    invoiceValue: '',
    createBilty: 'No',
    lorryNo: '',
    addedBy: '',
    addedDate: '',
  });

  // Fetch customers
  useEffect(() => {
    getDocs(collection(db, 'customers')).then((snap) =>
      setCustomers(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
  }, []);

  // Fetch drivers
  useEffect(() => {
    getDocs(collection(db, 'drivers')).then((snap) =>
      setDrivers(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
  }, []);

  // Auto increment lorryNo
  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(collection(db, 'dailyTrips'));
      const all = snap.docs.map((d) => d.data());
      const maxNo = all.length ? Math.max(...all.map((t) => t.lorryNo || 0)) : 1000;
      setFormData((p) => ({ ...p, lorryNo: maxNo + 1 }));
    };
    load();
  }, []);

  // Logged in user
  useEffect(() => {
    const user = auth.currentUser;
    setFormData((p) => ({
      ...p,
      addedBy: user?.email || '',
      addedDate: new Date().toLocaleString(),
    }));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCustomerChange = (e) => {
    const id = e.target.value;
    const selected = customers.find((c) => c.id === id);
    setFormData((p) => ({
      ...p,
      customerId: id,
      consignorGST: selected?.gstNumber || '',
      consigneeGST: selected?.gstNumber || '',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, 'dailyTrips'), {
      ...formData,
      createdAt: serverTimestamp(),
    });
    navigate('/trip-list');
  };

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4">Account</Typography>
      </div>
      <Grid container spacing={3}>
        <Grid
          size={{
            lg: 8,
            md: 6,
            xs: 12,
          }}
        >
          <TripForm
            formData={formData}
            customers={customers}
            drivers={drivers}
            onChange={handleChange}
            onCustomerChange={handleCustomerChange}
            onSubmit={handleSubmit}
            submitText="Save Trip"
          />
        </Grid>
      </Grid>
    </Stack>
  );
}
