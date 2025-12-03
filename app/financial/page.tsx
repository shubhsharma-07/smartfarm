'use client'
import React, { useState } from 'react';

const initialEntries = [
  { id: 1, type: 'Income', amount: 5000, date: '2024-06-01', description: 'Tomato sales' },
  { id: 2, type: 'Expense', amount: 2000, date: '2024-06-02', description: 'Fertilizer' },
];

export default function FinancialPage() {
  const [entries, setEntries] = useState(initialEntries);
  const [form, setForm] = useState({ type: 'Income', amount: '', date: '', description: '' });

  const income = entries.filter(e => e.type === 'Income').reduce((sum, e) => sum + Number(e.amount), 0);
  const expenses = entries.filter(e => e.type === 'Expense').reduce((sum, e) => sum + Number(e.amount), 0);
  const profit = income - expenses;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.amount || !form.date || !form.description) return;
    setEntries([
      ...entries,
      { id: Date.now(), ...form, amount: Number(form.amount) },
    ]);
    setForm({ type: 'Income', amount: '', date: '', description: '' });
  };

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">💰 Financial Overview</h1>
      <p className="text-gray-600 mb-8">Track your farm's income, expenses, and profit trends.</p>
      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-green-50 rounded-lg p-6 text-center">
          <div className="text-sm text-gray-500">Income</div>
          <div className="text-2xl font-bold text-green-700">${income.toLocaleString()}</div>
        </div>
        <div className="bg-red-50 rounded-lg p-6 text-center">
          <div className="text-sm text-gray-500">Expenses</div>
          <div className="text-2xl font-bold text-red-700">${expenses.toLocaleString()}</div>
        </div>
        <div className="bg-blue-50 rounded-lg p-6 text-center">
          <div className="text-sm text-gray-500">Profit</div>
          <div className="text-2xl font-bold text-blue-700">${profit.toLocaleString()}</div>
        </div>
      </div>
      {/* Bar Chart */}
      <div className="mb-8">
        <div className="h-32 flex items-end gap-8">
          <div className="flex-1 flex flex-col items-center">
            <div className="w-10 bg-green-500 rounded-t" style={{ height: `${income / 100}px` }}></div>
            <div className="mt-2 text-sm text-green-700">Income</div>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <div className="w-10 bg-red-500 rounded-t" style={{ height: `${expenses / 100}px` }}></div>
            <div className="mt-2 text-sm text-red-700">Expenses</div>
          </div>
        </div>
      </div>
      {/* Add Entry Form */}
      <form onSubmit={handleSubmit} className="mb-8 bg-white rounded-lg shadow p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>
        <button type="submit" className="md:col-span-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 mt-2">Add Entry</button>
      </form>
      {/* Entries Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {entries.map(entry => (
              <tr key={entry.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{entry.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">${entry.amount.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
} 