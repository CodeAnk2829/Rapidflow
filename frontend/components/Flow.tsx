"use client";

import React, { useEffect, useState } from "react";
import { ReactFlow, Controls, Background, BackgroundVariant } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import CustomNode from "./CustomNode";
import AddActionButton from "./buttons/AddActionButton";
import { AppChip } from "./Icons";

const BACKEND_URL = process.env.NEXT_PUBLIC_URL;
interface Event {
    id: string,
    name: string,
    image: string
}

const TRIGGER_DESC = "Select the event that starts your Zap";
const ACTION_DESC = "Select the event for your Zap to run";
const CHANGE_DESC = "Click to change";
const STEP = 190;

const defaultEdgeOptions = {
    style: { stroke: "#ff8a1f", strokeWidth: 2 },
};

const initialNodes = [
    {
        id: '1',
        position: { x: 0, y: 0 },
        data: { label: <CustomNode title="Trigger" index={1} onClick={() => alert("Trigger")}>Select the event that starts your Zap</CustomNode> },
        width: 500,
        style: {
            fontSize: 20,
        },
    }, {
        id: '2',
        position: { x: 0, y: 0 },
        data: {
            label: <CustomNode title="Action" index={2} onClick={() => {

            }}>{ACTION_DESC}</CustomNode>,
        },
        width: 460,
    },
];

const initialEdges = [{ id: 'e1-2', source: '1', target: '2' }];

export default function Flow() {
    const [nodes, setNodes] = useState(initialNodes);
    const [edges, setEdges] = useState(initialEdges);
    const [centerX, setCenterX] = useState(0);
    const [centerY, setCenterY] = useState(0);
    const [counter, setCounter] = useState(3);
    const [loading, setLoading] = useState(true);
    const [indexOfCurrNode, setIndexOfCurrNode] = useState<number>(1);
    const [isModelOpen, setIsModalOpen] = useState(false);
    const [selectedTrigger, setSelectedTrigger] = useState<Event>({
        id: "",
        name: "",
        image: ""
    });
    const [selectedActions, setSelectedActions] = useState<Event[]>([])

    useEffect(() => {
        const setNodeInCenter = () => {
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            setCenterX(viewportWidth / 2);
            setCenterY(viewportHeight / 2);

            setNodes([
                {
                    id: '1',
                    position: { x: centerX - 230, y: centerY - 280 },
                    data: {
                        label: <CustomNode title={selectedTrigger?.name ? selectedTrigger?.name : "Trigger"} index={1} onClick={() => {
                            setIndexOfCurrNode(1);
                            setIsModalOpen(true);
                        }}>{TRIGGER_DESC}</CustomNode>,
                    },
                    width: 460,
                }, {
                    id: '2',
                    position: { x: centerX - 230, y: centerY - 280 + STEP },
                    data: {
                        label: <CustomNode title={selectedActions?.length !== 0 ? selectedActions[0]?.name : "Action"} index={2} onClick={() => {
                            setIndexOfCurrNode(2);
                            setIsModalOpen(true);
                        }}>{ACTION_DESC}</CustomNode>,
                    },
                    width: 460,
                },

            ]);

            setEdges([{ id: 'e1-2', source: '1', target: '2' }])
        };
        setNodeInCenter();

        window.addEventListener('resize', setNodeInCenter);

        return () => {
            window.removeEventListener('resize', setNodeInCenter);
        };
    }, [centerX, centerY]);

    useEffect(() => {
        fetch(`${BACKEND_URL}/api/v1/trigger/available`)
            .then(async (res) => {
                if (!res.ok) {
                    throw new Error("Something went wrong while fetching triggers for modal");
                }
                const data = await res.json();
                console.log("this is fetch for triggers");
                console.log(data.availableTrigger);
                setSelectedTrigger(data.availableTrigger[0])
            }).catch((err: any) => {
                console.error(err);
            }).finally(() => {
                fetch(`${BACKEND_URL}/api/v1/action/available`)
                    .then(async (res) => {
                        if (!res.ok) {
                            throw new Error("Something went wrong while fetching the actions");
                        }
                        const data = await res.json();
                        console.log("this is fetch for actions");
                        console.log(data.availableAction);
                        setSelectedActions(data.availableAction);
                    }).catch((err) => {
                        console.error(err);
                    }).finally(() => {
                        setLoading(false);
                    })
            })
    }, []);

    const handleModalSelect = (selectedEvent: Event, currEventIndex: number) => {
        setNodes(a => {
            const updatedNodes = a.map((event) => {
                if (currEventIndex.toString() === event.id) {
                    return {
                        ...event, 
                        data: {
                            ...event.data, 
                            label: (
                                <CustomNode
                                    title={selectedEvent.name}
                                    index={currEventIndex}
                                    selected
                                    onClick={() => {
                                        setIndexOfCurrNode(currEventIndex);
                                        setIsModalOpen(true);
                                    }}
                                >
                                    {CHANGE_DESC}
                                </CustomNode>
                            ),
                        },
                    };
                }
                return event;
            });

            return updatedNodes;
        });

        setIsModalOpen(false); 
    };

    
    const addAction = () => {
        setCounter(c => c + 1);
        setNodes(a => {
            const newArray = [...a];
            newArray.push({
                id: counter.toString(),
                position: { x: centerX - 230, y: centerY - 280 + STEP * (counter - 1) },
                data: {
                    label: <CustomNode title="Action" index={counter} onClick={() => {
                        setIndexOfCurrNode(counter)
                        setIsModalOpen(true);
                    }}>{ACTION_DESC}</CustomNode>,
                },
                width: 460,
            })
            return newArray;
        });
        setEdges(e => [...e, { id: `e${counter - 1}-${counter}`, source: (counter - 1).toString(), target: counter.toString() }])
    };

    return <div className="relative h-[calc(100vh-4rem)] w-screen overflow-hidden">
        <div className="absolute left-5 top-5 z-20">
            <AddActionButton onClick={addAction} />
        </div>
        <ReactFlow
            edges={edges}
            nodes={nodes}
            colorMode="dark"
            defaultEdgeOptions={defaultEdgeOptions}
            proOptions={{ hideAttribution: true }}
            style={{ pointerEvents: isModelOpen ? 'none' : 'auto' }}
        >
            <Background variant={BackgroundVariant.Dots} gap={22} size={1.5} color="rgba(255,255,255,0.12)" />
            <Controls showInteractive={false} />
        </ReactFlow>
        {isModelOpen && <Modal
            index={indexOfCurrNode}
            loading={loading}
            onClose={() => setIsModalOpen(false)}
            onEventSelect={handleModalSelect}
            actions={selectedActions}
            trigger={selectedTrigger}
        />}
    </div>
}

interface ModalProps {
    index: number;
    loading: boolean;
    onClose: () => void;
    onEventSelect: (selectedEvent: Event, index: number) => void;
    actions: Event[];
    trigger: Event
}

const Modal: React.FC<ModalProps> = ({ index, onClose, onEventSelect, loading, actions, trigger }) => {
    const [query, setQuery] = useState("");

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    const matches = (e: Event) => e.name.toLowerCase().includes(query.trim().toLowerCase());
    const filteredActions = actions.filter(matches);
    const showTrigger = Boolean(trigger?.name) && matches(trigger);

    return (
        <div
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                className="w-full max-w-lg animate-pop-in rounded-3xl border border-white/10 bg-surface-raised p-6 shadow-card"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">Choose your {index === 1 ? "trigger" : "action"}</h2>
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="grid size-8 place-items-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <input
                    type="text"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search apps and tools..."
                    className="mb-5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
                />

                {loading ? <div className="grid place-items-center py-12">
                    <div className="size-8 animate-spin rounded-full border-2 border-white/10 border-t-brand-400" />
                </div> : <div className="max-h-[50vh] space-y-6 overflow-y-auto pr-1">
                    {filteredActions.length > 0 && <Section title="Your top apps">
                        {filteredActions.map((action: Event) => (
                            <AppOption key={action.id} name={action.name} onClick={() => onEventSelect(action, index)} />
                        ))}
                    </Section>}

                    {showTrigger && <Section title="Popular built-in tools">
                        <AppOption name={trigger.name} onClick={() => onEventSelect(trigger, index)} />
                    </Section>}

                    {filteredActions.length === 0 && !showTrigger &&
                        <p className="py-8 text-center text-sm text-slate-500">No apps match &ldquo;{query}&rdquo;</p>}
                </div>}
            </div>
        </div>
    );
};

function Section({ title, children }: { title: string, children: React.ReactNode }) {
    return <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</h3>
        <div className="grid grid-cols-2 gap-2">{children}</div>
    </div>
}

function AppOption({ name, onClick }: { name: string, onClick: () => void }) {
    return <button
        onClick={onClick}
        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-start text-sm font-medium text-slate-200 transition-all hover:border-brand-400/50 hover:bg-brand-500/10 hover:text-white"
    >
        <AppChip name={name} size="md" />
        <span className="truncate">{name}</span>
    </button>
}
