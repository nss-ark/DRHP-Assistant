"use client";

import { useState } from "react";
import { X, Save, Plus, Trash2 } from "lucide-react";

interface TruthSource {
    clientName: string;
    clientLegalName: string;
    cin: string;
    incorporationDate: string;
    registeredOffice: string;
    corporateOffice: string;
    website: string;
    authorizedCapital: string;
    paidUpCapital: string;
    faceValue: string;
    promoters: string[];
    customFields: Record<string, string>;
}

interface TruthSourceSidebarProps {
    truthSource: TruthSource;
    onUpdate: (truthSource: TruthSource) => void;
    onClose: () => void;
}

export default function TruthSourceSidebar({
    truthSource,
    onUpdate,
    onClose,
}: TruthSourceSidebarProps) {
    const [localSource, setLocalSource] = useState(truthSource);
    const [newPromoter, setNewPromoter] = useState("");
    const [newFieldKey, setNewFieldKey] = useState("");
    const [newFieldValue, setNewFieldValue] = useState("");

    const handleChange = (field: keyof TruthSource, value: string) => {
        setLocalSource((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const addPromoter = () => {
        if (newPromoter.trim()) {
            setLocalSource((prev) => ({
                ...prev,
                promoters: [...prev.promoters, newPromoter.trim()],
            }));
            setNewPromoter("");
        }
    };

    const removePromoter = (index: number) => {
        setLocalSource((prev) => ({
            ...prev,
            promoters: prev.promoters.filter((_, i) => i !== index),
        }));
    };

    const addCustomField = () => {
        if (newFieldKey.trim() && newFieldValue.trim()) {
            setLocalSource((prev) => ({
                ...prev,
                customFields: {
                    ...prev.customFields,
                    [newFieldKey.trim()]: newFieldValue.trim(),
                },
            }));
            setNewFieldKey("");
            setNewFieldValue("");
        }
    };

    const removeCustomField = (key: string) => {
        setLocalSource((prev) => {
            const newFields = { ...prev.customFields };
            delete newFields[key];
            return { ...prev, customFields: newFields };
        });
    };

    const handleSave = () => {
        onUpdate(localSource);
        onClose();
    };

    const inputClass =
        "w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors";
    const labelClass = "text-xs text-slate-500 mb-1.5 block";

    return (
        <div className="fixed inset-y-0 right-0 w-96 bg-slate-900 border-l border-slate-700 shadow-2xl z-40 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold">Truth Source</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Client data for placeholder replacement
                    </p>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Company Information */}
                <div>
                    <h3 className="text-sm font-medium text-slate-300 mb-3">
                        Company Information
                    </h3>
                    <div className="space-y-3">
                        <div>
                            <label className={labelClass}>Client Name (Short)</label>
                            <input
                                type="text"
                                value={localSource.clientName}
                                onChange={(e) => handleChange("clientName", e.target.value)}
                                placeholder="e.g., Alpha Corp"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Legal Name</label>
                            <input
                                type="text"
                                value={localSource.clientLegalName}
                                onChange={(e) => handleChange("clientLegalName", e.target.value)}
                                placeholder="e.g., Alpha Corporation Limited"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>CIN</label>
                            <input
                                type="text"
                                value={localSource.cin}
                                onChange={(e) => handleChange("cin", e.target.value)}
                                placeholder="e.g., L12345MH2020PLC123456"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Incorporation Date</label>
                            <input
                                type="text"
                                value={localSource.incorporationDate}
                                onChange={(e) => handleChange("incorporationDate", e.target.value)}
                                placeholder="e.g., January 15, 2020"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Registered Office</label>
                            <textarea
                                value={localSource.registeredOffice}
                                onChange={(e) => handleChange("registeredOffice", e.target.value)}
                                placeholder="Full address..."
                                rows={2}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Website</label>
                            <input
                                type="text"
                                value={localSource.website}
                                onChange={(e) => handleChange("website", e.target.value)}
                                placeholder="e.g., www.alphacorp.com"
                                className={inputClass}
                            />
                        </div>
                    </div>
                </div>

                {/* Capital Structure */}
                <div>
                    <h3 className="text-sm font-medium text-slate-300 mb-3">
                        Capital Structure
                    </h3>
                    <div className="space-y-3">
                        <div>
                            <label className={labelClass}>Authorized Capital</label>
                            <input
                                type="text"
                                value={localSource.authorizedCapital}
                                onChange={(e) => handleChange("authorizedCapital", e.target.value)}
                                placeholder="e.g., ₹ 500 crore"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Paid-up Capital</label>
                            <input
                                type="text"
                                value={localSource.paidUpCapital}
                                onChange={(e) => handleChange("paidUpCapital", e.target.value)}
                                placeholder="e.g., ₹ 250 crore"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Face Value per Share</label>
                            <input
                                type="text"
                                value={localSource.faceValue}
                                onChange={(e) => handleChange("faceValue", e.target.value)}
                                placeholder="e.g., ₹ 10"
                                className={inputClass}
                            />
                        </div>
                    </div>
                </div>

                {/* Promoters */}
                <div>
                    <h3 className="text-sm font-medium text-slate-300 mb-3">Promoters</h3>
                    <div className="space-y-2">
                        {localSource.promoters.map((promoter, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-2 px-3 py-2 bg-slate-800 rounded-lg"
                            >
                                <span className="flex-1 text-sm">{promoter}</span>
                                <button
                                    onClick={() => removePromoter(index)}
                                    className="p-1 text-red-400 hover:bg-red-500/20 rounded transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newPromoter}
                                onChange={(e) => setNewPromoter(e.target.value)}
                                placeholder="Add promoter name..."
                                className={inputClass}
                                onKeyDown={(e) => e.key === "Enter" && addPromoter()}
                            />
                            <button
                                onClick={addPromoter}
                                className="px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Custom Fields */}
                <div>
                    <h3 className="text-sm font-medium text-slate-300 mb-3">
                        Custom Fields
                    </h3>
                    <div className="space-y-2">
                        {Object.entries(localSource.customFields).map(([key, value]) => (
                            <div
                                key={key}
                                className="flex items-center gap-2 px-3 py-2 bg-slate-800 rounded-lg"
                            >
                                <span className="text-xs text-slate-500 w-24 truncate">
                                    {key}:
                                </span>
                                <span className="flex-1 text-sm truncate">{value}</span>
                                <button
                                    onClick={() => removeCustomField(key)}
                                    className="p-1 text-red-400 hover:bg-red-500/20 rounded transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="text"
                                value={newFieldKey}
                                onChange={(e) => setNewFieldKey(e.target.value)}
                                placeholder="Field name..."
                                className={inputClass}
                            />
                            <input
                                type="text"
                                value={newFieldValue}
                                onChange={(e) => setNewFieldValue(e.target.value)}
                                placeholder="Value..."
                                className={inputClass}
                            />
                        </div>
                        <button
                            onClick={addCustomField}
                            className="w-full px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            Add Custom Field
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={handleSave}
                    className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                    <Save className="w-4 h-4" />
                    Save Truth Source
                </button>
            </div>
        </div>
    );
}
