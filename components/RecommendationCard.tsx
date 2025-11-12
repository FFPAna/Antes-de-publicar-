
import React from 'react';
import { Recommendation, RecommendationType } from '../types';
import { CheckCircleIcon, WarningIcon, XCircleIcon } from './icons';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

const cardConfig = {
    [RecommendationType.SeemsReliable]: {
        Icon: CheckCircleIcon,
        bgColor: 'bg-green-100',
        borderColor: 'border-green-400',
        textColor: 'text-green-800',
        iconColor: 'text-green-500',
    },
    [RecommendationType.ShareCarefully]: {
        Icon: WarningIcon,
        bgColor: 'bg-yellow-100',
        borderColor: 'border-yellow-400',
        textColor: 'text-yellow-800',
        iconColor: 'text-yellow-500',
    },
    [RecommendationType.DoNotShare]: {
        Icon: XCircleIcon,
        bgColor: 'bg-red-100',
        borderColor: 'border-red-400',
        textColor: 'text-red-800',
        iconColor: 'text-red-500',
    }
};

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
    const config = cardConfig[recommendation.type];

    if (!config) return null;

    const { Icon, bgColor, borderColor, textColor, iconColor } = config;

    return (
        <div className={`p-6 rounded-lg shadow-lg border-l-4 w-full animate-fade-in ${bgColor} ${borderColor}`}>
            <div className="flex items-start">
                <Icon className={`h-10 w-10 mr-4 flex-shrink-0 ${iconColor}`} />
                <div>
                    <h3 className={`text-2xl font-bold ${textColor}`}>{recommendation.type}</h3>
                    <p className={`mt-2 text-lg ${textColor}`}>
                        {recommendation.explanation}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RecommendationCard;
