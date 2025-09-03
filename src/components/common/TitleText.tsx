import CustomText from './CustomText';

interface TitleTextProps {
  text: string;
  textClassName?: string;
  className?: string;
}

const TitleText: React.FC<TitleTextProps> = ({
  text,
  textClassName = 'text-suplementary-700 text-base',
  className = '',
}) => {
  return (
    <CustomText
      className={`${textClassName} ${className} font-bold leading-tight tracking-wider`}>
      {text}
    </CustomText>
  );
};

export default TitleText;
