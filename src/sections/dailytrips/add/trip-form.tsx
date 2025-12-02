import React from 'react';
import { useState, useCallback } from 'react';

import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import {
  Box,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  CardActions,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  OutlinedInput,
  CardHeader,
} from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';

interface Customer {
  id: string;
  name: string;
}

interface Driver {
  id: string;
  name: string;
}

interface TripFormData {
  customerId?: string;
  driverId?: string;
  fromLocation?: string;
  toLocation?: string;
  consignorGST?: string;
  consigneeGST?: string;
  invoiceValue?: number | string;
  createBilty?: string;
  lorryNo?: string;
}

interface TripFormProps {
  formData: TripFormData;
  customers: Customer[];
  drivers: Driver[];
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
  onCustomerChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  submitText?: string;
}

export default function TripForm({
  formData,
  customers,
  drivers,
  onChange,
  onCustomerChange,
  onSubmit,
  submitText,
}: TripFormProps) {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const renderForms = (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-end',
        flexDirection: 'column',
      }}
    >
      <TextField
        fullWidth
        name="email"
        label="Email address"
        defaultValue="hello@gmail.com"
        sx={{ mb: 3 }}
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <TextField
        fullWidth
        name="password"
        label="Password"
        defaultValue="@demo1234"
        type={showPassword ? 'text' : 'password'}
        slotProps={{
          inputLabel: { shrink: true },
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
        sx={{ mb: 3 }}
      />

      <Button fullWidth size="large" type="submit" color="inherit" variant="contained">
        Sign in
      </Button>
    </Box>
  );
  const [loading, setLoading] = React.useState(false);

  //const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleChange = (e) => {
    console.log('Change Event:', e.target.name, e.target.value);
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // const id = await addTrip(formData);
    /* if (id) {
      setLoading(false);
      //router.push("/dashboard/dailytrips");
      router.replace('/dashboard/dailytrips');
    }*/
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit(event);
      }}
    >
      <Card>
        <CardHeader subheader="Daily Trip Information" title="Add Trip" />
        <Divider />
        {loading ? (
          <>Loading...</>
        ) : (
          <>
            <CardContent>
              <Grid container spacing={3}>
                {/* Customer */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth required>
                    <InputLabel>Customer</InputLabel>
                    <Select
                      name="customer"
                      label="Customer"
                      //value={formData.customer}
                      onChange={handleChange}
                    >
                      {customers.map((c) => (
                        <MenuItem key={c.id} value={c.id}>
                          {c.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Driver */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth required>
                    <InputLabel>Driver</InputLabel>
                    <Select
                      name="driver"
                      label="Driver"
                      // value={formData.driver}
                      onChange={handleChange}
                    >
                      {drivers.map((d) => (
                        <MenuItem key={d.id} value={d.id}>
                          {d.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* From Address */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth required>
                    <InputLabel>From Address</InputLabel>
                    <OutlinedInput
                      name="fromAddress"
                      label="From Address"
                      // value={formData.fromAddress}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* To Address */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth required>
                    <InputLabel>To Address</InputLabel>
                    <OutlinedInput
                      name="toAddress"
                      label="To Address"
                      // value={formData.toAddress}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Date */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel shrink>Date</InputLabel>
                    <OutlinedInput
                      type="date"
                      name="date"
                      //  value={formData.date}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Lorry No (Auto ID) */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel>Lorry No</InputLabel>
                    <OutlinedInput
                      name="lorryNo"
                      label="Lorry No"
                      value={formData.lorryNo}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Number Of Bags */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel>Number of Bags</InputLabel>
                    <OutlinedInput
                      name="numberOfBags"
                      label="Number of Bags"
                      type="number"
                      // value={formData.numberOfBags}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Description */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel>Description</InputLabel>
                    <OutlinedInput
                      name="description"
                      label="Description"
                      //   value={formData.description}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Consignor GST */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel>Consignor GST</InputLabel>
                    <OutlinedInput
                      name="consignorGst"
                      label="Consignor GST"
                      // value={formData.consignorGst}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Consignee GST */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel>Consignee GST</InputLabel>
                    <OutlinedInput
                      name="consigneeGst"
                      label="Consignee GST"
                      // value={formData.consigneeGst}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Goods Value */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel>Goods Value</InputLabel>
                    <OutlinedInput
                      name="goodsValue"
                      label="Goods Value"
                      type="number"
                      //  value={formData.goodsValue}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Invoice Bill No */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel>Invoice Bill No</InputLabel>
                    <OutlinedInput
                      name="invoiceBillNo"
                      label="Invoice Bill No"
                      //   value={formData.invoiceBillNo}
                      onChange={handleChange}
                    />
                  </FormControl>
                </Grid>

                {/* Create Invoice? */}
                <Grid size={{ md: 6, xs: 12 }}>
                  <FormControl fullWidth>
                    <InputLabel>Create Invoice?</InputLabel>
                    <Select
                      name="createInvoice"
                      label="Create Invoice?"
                      //  value={formData.createInvoice}
                      onChange={handleChange}
                    >
                      <MenuItem value="yes">Yes</MenuItem>
                      <MenuItem value="no">No</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
            <Divider />
            <CardActions sx={{ justifyContent: 'flex-end' }}>
              <Button type="submit" variant="contained">
                Add Trip
              </Button>
            </CardActions>{' '}
          </>
        )}
      </Card>
    </form>
  );
}
